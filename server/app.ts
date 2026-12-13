import express, { NextFunction, Request, Response } from 'express';
import multer from 'multer';
import { INITIAL_PROPERTIES } from '../src/data/mockProperties';
import { Property } from '../src/types';
import { validateAndMapPropertyPayload } from './propertyMapper';
import { ServerDataGateway, SupabaseGateway } from './supabase';

const ACCESS_COOKIE = 'nn_owner_access';
const REFRESH_COOKIE = 'nn_owner_refresh';
const ALLOWED_IMAGE_MIME = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']);
const VALID_STATUSES = new Set<Property['status']>(['available', 'under_deal', 'under-offer', 'sold']);

interface AuthenticatedRequest extends Request {
  ownerUser?: { id: string; email: string };
  ownerAccessToken?: string;
}

function parseCookies(cookieHeader?: string): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;

  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (!key) continue;
    try {
      cookies[key] = decodeURIComponent(val);
    } catch {
      cookies[key] = val;
    }
  }
  return cookies;
}

function isSecureRequest(req: Request): boolean {
  return (
    req.secure ||
    req.headers['x-forwarded-proto'] === 'https' ||
    process.env.NODE_ENV === 'production'
  );
}

function setAuthCookies(
  req: Request,
  res: Response,
  accessToken: string,
  refreshToken: string,
  expiresInSeconds = 3600
) {
  const secure = isSecureRequest(req);
  const common = {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure,
    path: '/',
  };

  res.cookie(ACCESS_COOKIE, accessToken, {
    ...common,
    maxAge: Math.max(expiresInSeconds, 300) * 1000,
  });
  res.cookie(REFRESH_COOKIE, refreshToken, {
    ...common,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function clearAuthCookies(req: Request, res: Response) {
  const secure = isSecureRequest(req);
  const opts = {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure,
    path: '/',
  };
  res.clearCookie(ACCESS_COOKIE, opts);
  res.clearCookie(REFRESH_COOKIE, opts);
}

function extractTokens(req: Request): { accessToken?: string; refreshToken?: string } {
  const cookies = parseCookies(req.headers.cookie);
  const authHeader = req.headers.authorization;
  const bearerToken =
    authHeader && authHeader.toLowerCase().startsWith('bearer ')
      ? authHeader.slice(7).trim()
      : undefined;

  return {
    accessToken: bearerToken || cookies[ACCESS_COOKIE],
    refreshToken: cookies[REFRESH_COOKIE],
  };
}

export function createApp(gateway: ServerDataGateway = new SupabaseGateway()) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024, files: 1 },
    fileFilter: (_req, file, cb) => {
      if (ALLOWED_IMAGE_MIME.has(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error('Unsupported image format. Please upload JPEG, PNG, WebP, or GIF.'));
      }
    },
  });

  // Basic in-memory rate limiting for failed login attempts per IP
  const loginAttempts = new Map<string, { count: number; resetAt: number }>();
  const RATE_WINDOW_MS = 15 * 60 * 1000;
  const MAX_LOGIN_ATTEMPTS = 10;

  function checkRateLimit(ip: string): boolean {
    const now = Date.now();
    const record = loginAttempts.get(ip);
    if (!record || record.resetAt <= now) {
      return true;
    }
    return record.count < MAX_LOGIN_ATTEMPTS;
  }

  function recordFailedLogin(ip: string) {
    const now = Date.now();
    const record = loginAttempts.get(ip);
    if (!record || record.resetAt <= now) {
      loginAttempts.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    } else {
      record.count += 1;
    }
  }

  function clearFailedLogin(ip: string) {
    loginAttempts.delete(ip);
  }

  // Global security headers
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

    if (req.path.startsWith('/nn-owner-control')) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    }
    if (req.path.startsWith('/api/auth') || req.path.startsWith('/api/admin')) {
      res.setHeader('Cache-Control', 'no-store, private');
    }
    next();
  });

  app.use(express.json({ limit: '2mb' }));

  // Helper to verify owner auth for API & SSR/route guards
  async function authenticateOwner(req: Request, res: Response) {
    const { accessToken, refreshToken } = extractTokens(req);
    const result = await gateway.verifyOwnerFromTokens(accessToken, refreshToken);
    if (result.authorized && result.refreshedSession) {
      setAuthCookies(
        req,
        res,
        result.refreshedSession.accessToken,
        result.refreshedSession.refreshToken,
        result.refreshedSession.expiresIn
      );
      return {
        ...result,
        effectiveAccessToken: result.refreshedSession.accessToken,
      };
    }
    return {
      ...result,
      effectiveAccessToken: accessToken,
    };
  }

  async function requireOwnerAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const auth = await authenticateOwner(req, res);
      if (!auth.authorized || !auth.user || !auth.effectiveAccessToken) {
        clearAuthCookies(req, res);
        return res.status(401).json({ error: 'Authentication required. Owner access only.' });
      }
      req.ownerUser = auth.user;
      req.ownerAccessToken = auth.effectiveAccessToken;
      return next();
    } catch {
      clearAuthCookies(req, res);
      return res.status(401).json({ error: 'Authentication verification failed.' });
    }
  }

  // Server-side protection for the private /nn-owner-control route
  app.get(/^\/nn-owner-control(?:\/(.*))?$/, async (req: Request, res: Response, next: NextFunction) => {
    const normalizedPath = req.path.replace(/\/+$/, '') || '/nn-owner-control';

    try {
      const auth = await authenticateOwner(req, res);
      if (normalizedPath === '/nn-owner-control/login') {
        if (auth.authorized) {
          return res.redirect(302, '/nn-owner-control');
        }
        return next();
      }

      if (!auth.authorized) {
        clearAuthCookies(req, res);
        return res.redirect(302, '/nn-owner-control/login');
      }

      return next();
    } catch {
      if (normalizedPath === '/nn-owner-control/login') {
        return next();
      }
      clearAuthCookies(req, res);
      return res.redirect(302, '/nn-owner-control/login');
    }
  });

  // Health Check
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      databaseConfigured: gateway.isConfigured(),
      authConfigured: gateway.isAuthConfigured(),
    });
  });

  // Public Listings Read API (Read-Only)
  app.get('/api/properties', async (_req, res) => {
    try {
      const rows = await gateway.listPublicProperties();
      if (rows === null) {
        res.setHeader('X-Data-Source', 'seed-fallback');
        return res.json({ properties: INITIAL_PROPERTIES, source: 'fallback' });
      }
      return res.json({ properties: rows, source: 'supabase' });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to load properties.';
      return res.status(500).json({ error: message });
    }
  });

  // Safe Public View Counter
  app.post('/api/properties/:id/view', async (req, res) => {
    try {
      await gateway.incrementPropertyViews(req.params.id);
      return res.status(204).end();
    } catch {
      return res.status(204).end();
    }
  });

  // Public Inquiry / Free Site Visit Submission
  app.post('/api/inquiries', async (req, res) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone number are required.' });
    }

    try {
      await gateway.createInquiry({
        propertyId: typeof body.propertyId === 'string' ? body.propertyId : undefined,
        propertyTitle: typeof body.propertyTitle === 'string' ? body.propertyTitle : undefined,
        name,
        phone,
        email: typeof body.email === 'string' ? body.email : undefined,
        area: typeof body.area === 'string' ? body.area : undefined,
        budget: typeof body.budget === 'string' ? body.budget : undefined,
        message: message || 'Site visit / property inquiry',
        preferredVisitDate: typeof body.preferredVisitDate === 'string' ? body.preferredVisitDate : undefined,
      });
      return res.status(201).json({ ok: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save inquiry.';
      return res.status(500).json({ error: msg });
    }
  });

  // Owner Authentication Endpoints
  app.post('/api/auth/login', async (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      return res.status(429).json({
        error: 'Too many failed login attempts. Please wait 15 minutes and try again.',
      });
    }

    if (!gateway.isAuthConfigured()) {
      return res.status(503).json({
        error: 'Server authentication is not configured. Configure SUPABASE_URL, SUPABASE_ANON_KEY, and ADMIN_OWNER_EMAIL.',
      });
    }

    const body = (req.body || {}) as Record<string, unknown>;
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const { session, error } = await gateway.signInWithPassword(email, password);
    if (!session) {
      recordFailedLogin(ip);
      clearAuthCookies(req, res);
      return res.status(401).json({ error: error || 'Invalid credentials.' });
    }

    clearFailedLogin(ip);
    setAuthCookies(req, res, session.accessToken, session.refreshToken, session.expiresIn);
    return res.json({
      authenticated: true,
      user: session.user,
    });
  });

  app.post('/api/auth/logout', (req, res) => {
    clearAuthCookies(req, res);
    return res.json({ ok: true });
  });

  app.get('/api/auth/session', async (req, res) => {
    try {
      const auth = await authenticateOwner(req, res);
      if (!auth.authorized || !auth.user) {
        clearAuthCookies(req, res);
        return res.status(401).json({ authenticated: false });
      }
      return res.json({
        authenticated: true,
        user: auth.user,
      });
    } catch {
      clearAuthCookies(req, res);
      return res.status(401).json({ authenticated: false });
    }
  });

  // Protected Owner Admin APIs
  app.get('/api/admin/properties', requireOwnerAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const properties = await gateway.listAdminProperties(req.ownerAccessToken!);
      return res.json({ properties });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch admin properties.';
      return res.status(500).json({ error: msg });
    }
  });

  app.post('/api/admin/properties', requireOwnerAuth, async (req: AuthenticatedRequest, res) => {
    const validated = validateAndMapPropertyPayload((req.body || {}) as Record<string, unknown>, req.ownerUser!.id, false);
    if (validated.error || !validated.data) {
      return res.status(400).json({ error: validated.error || 'Invalid property payload.' });
    }

    try {
      const created = await gateway.createProperty(req.ownerAccessToken!, validated.data);
      return res.status(201).json({ property: created });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create property.';
      return res.status(500).json({ error: msg });
    }
  });

  app.put('/api/admin/properties/:id', requireOwnerAuth, async (req: AuthenticatedRequest, res) => {
    const validated = validateAndMapPropertyPayload((req.body || {}) as Record<string, unknown>, req.ownerUser!.id, true);
    if (validated.error || !validated.data) {
      return res.status(400).json({ error: validated.error || 'Invalid property payload.' });
    }

    try {
      const updated = await gateway.updateProperty(req.ownerAccessToken!, req.params.id, validated.data);
      if (!updated) {
        return res.status(404).json({ error: 'Property not found.' });
      }
      return res.json({ property: updated });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update property.';
      return res.status(500).json({ error: msg });
    }
  });

  app.patch('/api/admin/properties/:id/status', requireOwnerAuth, async (req: AuthenticatedRequest, res) => {
    const status = (req.body?.status || '') as Property['status'];
    if (!VALID_STATUSES.has(status)) {
      return res.status(400).json({ error: 'Invalid status value.' });
    }

    try {
      const updated = await gateway.updatePropertyStatus(req.ownerAccessToken!, req.params.id, status);
      if (!updated) {
        return res.status(404).json({ error: 'Property not found.' });
      }
      return res.json({ property: updated });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update property status.';
      return res.status(500).json({ error: msg });
    }
  });

  app.delete('/api/admin/properties/:id', requireOwnerAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const deleted = await gateway.deleteProperty(req.ownerAccessToken!, req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Property not found.' });
      }
      return res.json({ ok: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to delete property.';
      return res.status(500).json({ error: msg });
    }
  });

  app.post('/api/admin/upload', requireOwnerAuth, (req: AuthenticatedRequest, res: Response) => {
    upload.single('file')(req, res, async (uploadErr) => {
      if (uploadErr) {
        return res.status(400).json({ error: uploadErr.message || 'Invalid image upload.' });
      }
      const file = req.file;
      if (!file) {
        return res.status(400).json({ error: 'No image file provided.' });
      }

      try {
        const result = await gateway.uploadPropertyImage(req.ownerAccessToken!, {
          buffer: file.buffer,
          originalname: file.originalname,
          mimetype: file.mimetype,
        });
        return res.status(201).json(result);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to upload image.';
        return res.status(500).json({ error: msg });
      }
    });
  });

  app.get('/api/admin/leads', requireOwnerAuth, async (req: AuthenticatedRequest, res) => {
    try {
      const leads = await gateway.listAdminLeads(req.ownerAccessToken!);
      return res.json({ leads });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch inquiries.';
      return res.status(500).json({ error: msg });
    }
  });

  // Explicitly reject unknown /api/* routes with JSON 404
  app.all('/api/*', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  return app;
}
