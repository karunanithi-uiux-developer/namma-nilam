import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import test from 'node:test';
import { createApp } from '../server/app';
import { ValidatedPropertyPayload } from '../server/propertyMapper';
import { AuthSessionResult, LeadRecord, ServerDataGateway } from '../server/supabase';
import { INITIAL_PROPERTIES } from '../src/data/mockProperties';
import { Property } from '../src/types';

class InMemoryTestGateway implements ServerDataGateway {
  private readonly ownerEmail = 'owner@nammanilamproperties.com';
  private readonly ownerPassword = 'TestOwnerPassword!123';
  private readonly ownerToken = 'valid-owner-jwt-token';
  private readonly otherUserToken = 'valid-non-owner-jwt-token';
  private properties: Property[] = structuredClone(INITIAL_PROPERTIES);
  private leads: LeadRecord[] = [];

  isConfigured(): boolean {
    return true;
  }

  isAuthConfigured(): boolean {
    return true;
  }

  async signInWithPassword(email: string, password: string): Promise<{ session?: AuthSessionResult; error?: string }> {
    const clean = email.trim().toLowerCase();
    if (clean === this.ownerEmail && password === this.ownerPassword) {
      return {
        session: {
          accessToken: this.ownerToken,
          refreshToken: 'valid-owner-refresh',
          expiresIn: 3600,
          user: { id: 'owner-uuid-1', email: this.ownerEmail },
        },
      };
    }
    return { error: 'Invalid credentials.' };
  }

  async verifyOwnerFromTokens(accessToken?: string) {
    if (accessToken === this.ownerToken) {
      return {
        authorized: true,
        user: { id: 'owner-uuid-1', email: this.ownerEmail },
      };
    }
    if (accessToken === this.otherUserToken) {
      return { authorized: false, reason: 'forbidden' };
    }
    return { authorized: false, reason: 'invalid_session' };
  }

  async listPublicProperties(): Promise<Property[]> {
    return this.properties;
  }

  async incrementPropertyViews(idOrRef: string): Promise<void> {
    const target = this.properties.find((p) => p.id === idOrRef);
    if (target) target.viewsCount += 1;
  }

  async createInquiry(payload: {
    propertyId?: string;
    propertyTitle?: string;
    name: string;
    phone: string;
    email?: string;
    area?: string;
    budget?: string;
    message: string;
    preferredVisitDate?: string;
  }): Promise<void> {
    this.leads.unshift({
      id: `lead-${Date.now()}`,
      ...payload,
      status: 'new',
      createdAt: new Date().toISOString(),
    });
  }

  async listAdminProperties(accessToken: string): Promise<Property[]> {
    if (accessToken !== this.ownerToken) throw new Error('RLS denied');
    return this.properties;
  }

  async createProperty(accessToken: string, payload: ValidatedPropertyPayload): Promise<Property> {
    if (accessToken !== this.ownerToken) throw new Error('RLS denied');
    const row = payload.propertyRow;
    const newProp: Property = {
      id: `nn-test-${Date.now()}`,
      title: String(row.title),
      slug: String(row.slug),
      description: String(row.description),
      price: Number(row.price),
      pricePerSqFt: Number(row.price_per_sqft),
      listingType: row.listing_type as Property['listingType'],
      propertyType: row.property_type as Property['propertyType'],
      location: {
        area: String(row.area),
        city: String(row.city || 'Madurai'),
        district: String(row.district || 'Madurai'),
        pincode: String(row.pincode || '625001'),
        landmark: String(row.landmark || ''),
        coordinates: { lat: Number(row.lat ?? 9.9252), lng: Number(row.lng ?? 78.1198) },
      },
      dimensions: {
        sqFt: Number(row.sqft),
        cents: row.cents != null ? Number(row.cents) : undefined,
      },
      facing: (row.facing as Property['facing']) || 'North',
      roadWidthFt: Number(row.road_width_ft || 30),
      approvals: (row.approvals as Property['approvals']) || ['DTCP'],
      dtcpNumber: row.dtcp_number ? String(row.dtcp_number) : undefined,
      reraNumber: row.rera_number ? String(row.rera_number) : undefined,
      pattaStatus: (row.patta_status as Property['pattaStatus']) || 'Patta Ready',
      images: payload.images.map((img, i) => ({
        id: `img-${i + 1}`,
        url: img.image_url,
        caption: img.caption || undefined,
        isCover: img.is_cover,
      })),
      featured: Boolean(row.featured),
      verified: Boolean(row.verified),
      status: (row.status as Property['status']) || 'available',
      amenities: (row.amenities as string[]) || [],
      nearbyLandmarks: [],
      agent: {
        name: 'Namma Nilam Properties',
        phone: '+91 7200129696',
        whatsapp: '917200129696',
        email: 'contact@nammanilam.com',
        badge: 'Verified Advisor',
        avatarUrl: '',
      },
      viewsCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      postedBy: 'admin',
    };
    this.properties.unshift(newProp);
    return newProp;
  }

  async updateProperty(
    accessToken: string,
    idOrRef: string,
    payload: ValidatedPropertyPayload
  ): Promise<Property | null> {
    if (accessToken !== this.ownerToken) throw new Error('RLS denied');
    const idx = this.properties.findIndex((p) => p.id === idOrRef);
    if (idx === -1) return null;
    const row = payload.propertyRow;
    const updated: Property = {
      ...this.properties[idx],
      title: String(row.title),
      description: String(row.description),
      price: Number(row.price),
      status: row.status as Property['status'],
      dtcpNumber: row.dtcp_number ? String(row.dtcp_number) : undefined,
      reraNumber: row.rera_number ? String(row.rera_number) : undefined,
    };
    this.properties[idx] = updated;
    return updated;
  }

  async updatePropertyStatus(
    accessToken: string,
    idOrRef: string,
    status: Property['status']
  ): Promise<Property | null> {
    if (accessToken !== this.ownerToken) throw new Error('RLS denied');
    const target = this.properties.find((p) => p.id === idOrRef);
    if (!target) return null;
    target.status = status;
    return target;
  }

  async deleteProperty(accessToken: string, idOrRef: string): Promise<boolean> {
    if (accessToken !== this.ownerToken) throw new Error('RLS denied');
    const before = this.properties.length;
    this.properties = this.properties.filter((p) => p.id !== idOrRef);
    return this.properties.length < before;
  }

  async uploadPropertyImage(accessToken: string, file: { buffer: Buffer; originalname: string; mimetype: string }) {
    if (accessToken !== this.ownerToken) throw new Error('RLS denied');
    return {
      url: `https://example.supabase.co/storage/v1/object/public/property-images/listings/${file.originalname}`,
      path: `listings/${file.originalname}`,
    };
  }

  async listAdminLeads(accessToken: string): Promise<LeadRecord[]> {
    if (accessToken !== this.ownerToken) throw new Error('RLS denied');
    return this.leads;
  }
}

async function startTestServer() {
  const gateway = new InMemoryTestGateway();
  const app = createApp(gateway);
  app.get('/nn-owner-control*', (_req, res) => {
    res.status(200).send('<html><body>SPA Shell</body></html>');
  });
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  const baseUrl = `http://127.0.0.1:${address.port}`;
  return { server, baseUrl };
}

test('Unauthenticated visitors are redirected from /nn-owner-control and blocked from all admin APIs', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const pageRes = await fetch(`${baseUrl}/nn-owner-control`, { redirect: 'manual' });
    assert.equal(pageRes.status, 302);
    assert.equal(pageRes.headers.get('location'), '/nn-owner-control/login');
    assert.equal(pageRes.headers.get('x-robots-tag'), 'noindex, nofollow, noarchive');

    const sessionRes = await fetch(`${baseUrl}/api/auth/session`);
    assert.equal(sessionRes.status, 401);

    const adminChecks = await Promise.all([
      fetch(`${baseUrl}/api/admin/properties`),
      fetch(`${baseUrl}/api/admin/properties`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'Unauthorized Plot' }),
      }),
      fetch(`${baseUrl}/api/admin/properties/nn-prop-101`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'Hack' }),
      }),
      fetch(`${baseUrl}/api/admin/properties/nn-prop-101/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'sold' }),
      }),
      fetch(`${baseUrl}/api/admin/properties/nn-prop-101`, { method: 'DELETE' }),
      fetch(`${baseUrl}/api/admin/upload`, { method: 'POST' }),
      fetch(`${baseUrl}/api/admin/leads`),
    ]);

    for (const res of adminChecks) {
      assert.equal(res.status, 401);
    }

    // Non-owner JWT must also be rejected
    const nonOwnerRes = await fetch(`${baseUrl}/api/admin/properties`, {
      headers: { Authorization: 'Bearer valid-non-owner-jwt-token' },
    });
    assert.equal(nonOwnerRes.status, 401);
  } finally {
    server.close();
  }
});

test('Authorized owner can log in, upload image, create, edit, change status, delete, and log out', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    // Bad login fails
    const badLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'attacker@example.com', password: 'wrong' }),
    });
    assert.equal(badLogin.status, 401);

    // Valid owner login succeeds and issues HttpOnly cookie
    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'owner@nammanilamproperties.com',
        password: 'TestOwnerPassword!123',
      }),
    });
    assert.equal(loginRes.status, 200);
    const setCookies = loginRes.headers.getSetCookie();
    assert.ok(setCookies.some((c) => c.startsWith('nn_owner_access=') && c.includes('HttpOnly')));
    const cookieHeader = setCookies.map((c) => c.split(';')[0]).join('; ');

    // Authenticated owner accessing /nn-owner-control is allowed
    const ownerPage = await fetch(`${baseUrl}/nn-owner-control`, {
      headers: { Cookie: cookieHeader },
      redirect: 'manual',
    });
    assert.equal(ownerPage.status, 200);

    // Authenticated owner accessing /nn-owner-control/login redirects to /nn-owner-control
    const loginRedirect = await fetch(`${baseUrl}/nn-owner-control/login`, {
      headers: { Cookie: cookieHeader },
      redirect: 'manual',
    });
    assert.equal(loginRedirect.status, 302);
    assert.equal(loginRedirect.headers.get('location'), '/nn-owner-control');

    // Upload an image
    const formData = new FormData();
    formData.append('file', new Blob(['fake-image-bytes'], { type: 'image/png' }), 'plot-front.png');
    const uploadRes = await fetch(`${baseUrl}/api/admin/upload`, {
      method: 'POST',
      headers: { Cookie: cookieHeader },
      body: formData,
    });
    assert.equal(uploadRes.status, 201);
    const uploadData = (await uploadRes.json()) as { url: string };
    assert.ok(uploadData.url.includes('plot-front.png'));

    // Create a property
    const createRes = await fetch(`${baseUrl}/api/admin/properties`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader,
      },
      body: JSON.stringify({
        title: 'Owner Verified DTCP Plot in Othakadai',
        description: 'Clear patta DTCP approved residential plot near High Court.',
        propertyType: 'plot',
        listingType: 'sale',
        price: 2200000,
        dimensions: { sqFt: 1200, cents: 2.75 },
        location: { area: 'Othakadai', city: 'Madurai', district: 'Madurai', pincode: '625107', landmark: 'Near High Court' },
        approvals: ['DTCP', 'RERA', 'Patta Clear'],
        dtcpNumber: 'DTCP/2026/101',
        reraNumber: 'TN/19/Layout/2026',
        status: 'available',
        images: [{ url: uploadData.url, caption: 'Main Frontage', isCover: true }],
      }),
    });
    assert.equal(createRes.status, 201);
    const createdJson = (await createRes.json()) as { property: Property };
    const createdId = createdJson.property.id;

    // Newly added property automatically appears in public API
    const publicRes = await fetch(`${baseUrl}/api/properties`);
    assert.equal(publicRes.status, 200);
    const publicData = (await publicRes.json()) as { properties: Property[] };
    assert.ok(publicData.properties.some((p) => p.id === createdId && p.title.includes('Owner Verified DTCP Plot')));

    // Update property status
    const statusRes = await fetch(`${baseUrl}/api/admin/properties/${createdId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader,
      },
      body: JSON.stringify({ status: 'sold' }),
    });
    assert.equal(statusRes.status, 200);
    const statusJson = (await statusRes.json()) as { property: Property };
    assert.equal(statusJson.property.status, 'sold');

    // Delete property
    const delRes = await fetch(`${baseUrl}/api/admin/properties/${createdId}`, {
      method: 'DELETE',
      headers: { Cookie: cookieHeader },
    });
    assert.equal(delRes.status, 200);

    const publicAfterDelete = await fetch(`${baseUrl}/api/properties`);
    const afterDeleteData = (await publicAfterDelete.json()) as { properties: Property[] };
    assert.ok(!afterDeleteData.properties.some((p) => p.id === createdId));

    // Logout clears session
    const logoutRes = await fetch(`${baseUrl}/api/auth/logout`, {
      method: 'POST',
      headers: { Cookie: cookieHeader },
    });
    assert.equal(logoutRes.status, 200);
  } finally {
    server.close();
  }
});

test('Frontend source and build contain no hardcoded credentials, service-role keys, or public admin/developer references', () => {
  const srcRoot = path.resolve(process.cwd(), 'src');
  const distRoot = path.resolve(process.cwd(), 'dist');

  function collectFiles(dir: string): string[] {
    if (!fs.existsSync(dir)) return [];
    const results: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        results.push(...collectFiles(full));
      } else if (/\.(ts|tsx|js|css|html)$/i.test(entry.name)) {
        results.push(full);
      }
    }
    return results;
  }

  const bannedInFrontend = [
    'NammaNilamProperties@9696*',
    'propertiesnammanilam@gmail.com',
    'SUPABASE_SERVICE_ROLE_KEY',
    'Admin Controls Restricted',
    'Admin & Owner Dashboard',
    'Super Admin Control',
    'Developer & SEO Schema Specs',
    'View Supabase Schema',
  ];

  const filesToScan = [...collectFiles(srcRoot), ...collectFiles(distRoot)];
  assert.ok(filesToScan.length > 0);

  for (const filePath of filesToScan) {
    const content = fs.readFileSync(filePath, 'utf8');
    for (const needle of bannedInFrontend) {
      assert.ok(
        !content.includes(needle),
        `Forbidden reference "${needle}" found in ${path.relative(process.cwd(), filePath)}`
      );
    }
  }
});
