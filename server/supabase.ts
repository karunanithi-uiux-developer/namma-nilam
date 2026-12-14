import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { DbPropertyImageRow, DbPropertyRow, isUuid, mapDbPropertyToProperty, ValidatedPropertyPayload } from './propertyMapper';
import { Property } from '../src/types';

export interface AuthSessionResult {
  accessToken: string;
  refreshToken: string;
  expiresIn?: number;
  user: {
    id: string;
    email: string;
  };
}

export interface LeadRecord {
  id: string;
  propertyId?: string;
  propertyTitle?: string;
  name: string;
  phone: string;
  email?: string;
  area?: string;
  budget?: string;
  message: string;
  preferredVisitDate?: string;
  status: string;
  createdAt: string;
}

export interface ServerDataGateway {
  isConfigured(): boolean;
  isAuthConfigured(): boolean;
  signInWithPassword(email: string, password: string): Promise<{ session?: AuthSessionResult; error?: string }>;
  verifyOwnerFromTokens(
    accessToken?: string,
    refreshToken?: string
  ): Promise<{
    authorized: boolean;
    user?: { id: string; email: string };
    refreshedSession?: { accessToken: string; refreshToken: string; expiresIn?: number };
    reason?: string;
  }>;
  listPublicProperties(): Promise<Property[] | null>;
  incrementPropertyViews(idOrRef: string): Promise<void>;
  createInquiry(payload: {
    propertyId?: string;
    propertyTitle?: string;
    name: string;
    phone: string;
    email?: string;
    area?: string;
    budget?: string;
    message: string;
    preferredVisitDate?: string;
  }): Promise<void>;
  listAdminProperties(accessToken: string): Promise<Property[]>;
  createProperty(accessToken: string, payload: ValidatedPropertyPayload): Promise<Property>;
  updateProperty(accessToken: string, idOrRef: string, payload: ValidatedPropertyPayload): Promise<Property | null>;
  updatePropertyStatus(accessToken: string, idOrRef: string, status: Property['status']): Promise<Property | null>;
  deleteProperty(accessToken: string, idOrRef: string): Promise<boolean>;
  uploadPropertyImage(
    accessToken: string,
    file: { buffer: Buffer; originalname: string; mimetype: string }
  ): Promise<{ url: string; path: string }>;
  listAdminLeads(accessToken: string): Promise<LeadRecord[]>;
}

function getEnvConfig() {
  const url = (process.env.SUPABASE_URL || '').trim();
  const anonKey = (process.env.SUPABASE_ANON_KEY || '').trim();
  const ownerEmail = (process.env.ADMIN_OWNER_EMAIL || '').trim().toLowerCase();
  return { url, anonKey, ownerEmail };
}

function createAnonClient(): SupabaseClient {
  const { url, anonKey } = getEnvConfig();
  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

function createUserScopedClient(accessToken: string): SupabaseClient {
  const { url, anonKey } = getEnvConfig();
  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  });
}

async function checkIsAuthorizedOwner(user: User | null, accessToken: string): Promise<boolean> {
  if (!user || !user.email) return false;
  const { ownerEmail } = getEnvConfig();
  if (!ownerEmail) return false;

  if (user.email.toLowerCase() !== ownerEmail) {
    return false;
  }

  // Also verify profile role in DB if a profile row exists (fail closed if profile is explicitly non-admin/inactive)
  try {
    const client = createUserScopedClient(accessToken);
    const { data: profile, error } = await client
      .from('profiles')
      .select('role, is_active')
      .eq('id', user.id)
      .maybeSingle();

    if (!error && profile) {
      if (profile.is_active === false || profile.role !== 'admin') {
        return false;
      }
    }
  } catch {
    // If profiles table is not yet populated for this owner user, email match + Supabase Auth still governs,
    // and RLS is_admin_owner() enforces DB authorization on all queries.
  }

  return true;
}

async function fetchPropertiesWithImages(client: SupabaseClient): Promise<Property[]> {
  const { data: rows, error } = await client
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch properties: ${error.message}`);
  }

  const propertyRows = (rows || []) as DbPropertyRow[];
  if (propertyRows.length === 0) {
    return [];
  }

  const ids = propertyRows.map((r) => r.id);
  const { data: images, error: imgError } = await client
    .from('property_images')
    .select('*')
    .in('property_id', ids)
    .order('sort_order', { ascending: true });

  if (imgError) {
    throw new Error(`Failed to fetch property images: ${imgError.message}`);
  }

  const imagesByProp = new Map<string, DbPropertyImageRow[]>();
  for (const img of (images || []) as DbPropertyImageRow[]) {
    const list = imagesByProp.get(img.property_id) || [];
    list.push(img);
    imagesByProp.set(img.property_id, list);
  }

  return propertyRows.map((row) => mapDbPropertyToProperty(row, imagesByProp.get(row.id) || []));
}

async function resolvePropertyUuid(client: SupabaseClient, idOrRef: string): Promise<string | null> {
  const column = isUuid(idOrRef) ? 'id' : 'external_ref';
  const { data, error } = await client
    .from('properties')
    .select('id')
    .eq(column, idOrRef)
    .maybeSingle();

  if (error || !data) return null;
  return data.id as string;
}

async function fetchSingleProperty(client: SupabaseClient, id: string): Promise<Property | null> {
  const { data: row, error } = await client
    .from('properties')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error || !row) return null;

  const { data: images } = await client
    .from('property_images')
    .select('*')
    .eq('property_id', id)
    .order('sort_order', { ascending: true });

  return mapDbPropertyToProperty(row as DbPropertyRow, (images || []) as DbPropertyImageRow[]);
}

export class SupabaseGateway implements ServerDataGateway {
  isConfigured(): boolean {
    const { url, anonKey } = getEnvConfig();
    const lowerUrl = url.toLowerCase();
    const lowerKey = anonKey.toLowerCase();
    return Boolean(
      url &&
      anonKey &&
      !lowerUrl.includes('your-project-ref') &&
      !lowerUrl.includes('your_project_ref') &&
      !lowerKey.includes('your-supabase') &&
      !lowerKey.includes('your_supabase')
    );
  }

  isAuthConfigured(): boolean {
    const { ownerEmail } = getEnvConfig();
    return this.isConfigured() && Boolean(ownerEmail && !ownerEmail.includes('your-owner-email'));
  }

  async signInWithPassword(email: string, password: string): Promise<{ session?: AuthSessionResult; error?: string }> {
    if (!this.isAuthConfigured()) {
      return { error: 'Owner authentication is not configured on the server.' };
    }

    const { ownerEmail } = getEnvConfig();
    const normalizedEmail = email.trim().toLowerCase();

    const authClient = createAnonClient();
    const { data, error } = await authClient.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });

    if (error || !data.session || !data.user) {
      if (error) {
        console.error('[auth] Supabase signInWithPassword error:', error.message);
        const msg = error.message.toLowerCase();
        if (msg.includes('fetch') || msg.includes('network') || msg.includes('enotfound')) {
          return { error: 'Unable to reach Supabase Auth. Verify SUPABASE_URL and SUPABASE_ANON_KEY in .env.' };
        }
        if (msg.includes('email not confirmed')) {
          return { error: 'Owner email is not confirmed in Supabase Auth. Confirm the user in Supabase Dashboard.' };
        }
      }
      return { error: 'Invalid credentials.' };
    }

    const isOwner = normalizedEmail === ownerEmail && (await checkIsAuthorizedOwner(data.user, data.session.access_token));
    if (!isOwner) {
      await authClient.auth.signOut().catch(() => undefined);
      return { error: 'Access denied. This portal is restricted to the authorized website owner.' };
    }

    return {
      session: {
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
        expiresIn: data.session.expires_in,
        user: {
          id: data.user.id,
          email: data.user.email || normalizedEmail,
        },
      },
    };
  }

  async verifyOwnerFromTokens(accessToken?: string, refreshToken?: string) {
    if (!this.isAuthConfigured()) {
      return { authorized: false, reason: 'auth_not_configured' };
    }

    if (!accessToken && !refreshToken) {
      return { authorized: false, reason: 'missing_token' };
    }

    const authClient = createAnonClient();

    if (accessToken) {
      const { data, error } = await authClient.auth.getUser(accessToken);
      if (!error && data.user) {
        const ok = await checkIsAuthorizedOwner(data.user, accessToken);
        if (ok) {
          return {
            authorized: true,
            user: { id: data.user.id, email: data.user.email || '' },
          };
        }
        return { authorized: false, reason: 'forbidden' };
      }
    }

    if (refreshToken) {
      const { data, error } = await authClient.auth.refreshSession({ refresh_token: refreshToken });
      if (!error && data.session && data.user) {
        const ok = await checkIsAuthorizedOwner(data.user, data.session.access_token);
        if (ok) {
          return {
            authorized: true,
            user: { id: data.user.id, email: data.user.email || '' },
            refreshedSession: {
              accessToken: data.session.access_token,
              refreshToken: data.session.refresh_token,
              expiresIn: data.session.expires_in,
            },
          };
        }
        return { authorized: false, reason: 'forbidden' };
      }
    }

    return { authorized: false, reason: 'invalid_session' };
  }

  async listPublicProperties(): Promise<Property[] | null> {
    if (!this.isConfigured()) {
      return null;
    }
    const client = createAnonClient();
    return fetchPropertiesWithImages(client);
  }

  async incrementPropertyViews(idOrRef: string): Promise<void> {
    if (!this.isConfigured()) return;
    const client = createAnonClient();
    const uuid = isUuid(idOrRef) ? idOrRef : await resolvePropertyUuid(client, idOrRef);
    if (!uuid) return;
    await client.rpc('increment_property_views', { target_id: uuid });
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
    if (!this.isConfigured()) return;
    const client = createAnonClient();
    let propertyUuid: string | null = null;
    if (payload.propertyId) {
      propertyUuid = isUuid(payload.propertyId)
        ? payload.propertyId
        : await resolvePropertyUuid(client, payload.propertyId);
    }

    const { error } = await client.from('inquiries').insert({
      property_id: propertyUuid,
      property_title: payload.propertyTitle || null,
      name: payload.name.trim(),
      phone: payload.phone.trim(),
      email: payload.email?.trim() || null,
      area: payload.area?.trim() || null,
      budget: payload.budget?.trim() || null,
      message: payload.message.trim(),
      preferred_visit_date: payload.preferredVisitDate || null,
      status: 'new',
    });

    if (error) {
      throw new Error(`Failed to submit inquiry: ${error.message}`);
    }
  }

  async listAdminProperties(accessToken: string): Promise<Property[]> {
    const client = createUserScopedClient(accessToken);
    return fetchPropertiesWithImages(client);
  }

  async createProperty(accessToken: string, payload: ValidatedPropertyPayload): Promise<Property> {
    const client = createUserScopedClient(accessToken);

    const { data: inserted, error } = await client
      .from('properties')
      .insert(payload.propertyRow)
      .select('id')
      .single();

    if (error || !inserted) {
      throw new Error(error?.message || 'Failed to create property.');
    }

    const propertyId = inserted.id as string;

    if (payload.images.length > 0) {
      const imageRows = payload.images.map((img) => ({
        property_id: propertyId,
        ...img,
      }));
      const { error: imgError } = await client.from('property_images').insert(imageRows);
      if (imgError) {
        await client.from('properties').delete().eq('id', propertyId);
        throw new Error(`Failed to save property images: ${imgError.message}`);
      }
    }

    const created = await fetchSingleProperty(client, propertyId);
    if (!created) {
      throw new Error('Property created but could not be reloaded.');
    }
    return created;
  }

  async updateProperty(
    accessToken: string,
    idOrRef: string,
    payload: ValidatedPropertyPayload
  ): Promise<Property | null> {
    const client = createUserScopedClient(accessToken);
    const propertyId = await resolvePropertyUuid(client, idOrRef);
    if (!propertyId) return null;

    const { error } = await client
      .from('properties')
      .update(payload.propertyRow)
      .eq('id', propertyId);

    if (error) {
      throw new Error(error.message);
    }

    const { error: delImgErr } = await client.from('property_images').delete().eq('property_id', propertyId);
    if (delImgErr) {
      throw new Error(`Failed to update property images: ${delImgErr.message}`);
    }

    if (payload.images.length > 0) {
      const imageRows = payload.images.map((img) => ({
        property_id: propertyId,
        ...img,
      }));
      const { error: insImgErr } = await client.from('property_images').insert(imageRows);
      if (insImgErr) {
        throw new Error(`Failed to insert updated property images: ${insImgErr.message}`);
      }
    }

    return fetchSingleProperty(client, propertyId);
  }

  async updatePropertyStatus(
    accessToken: string,
    idOrRef: string,
    status: Property['status']
  ): Promise<Property | null> {
    const client = createUserScopedClient(accessToken);
    const propertyId = await resolvePropertyUuid(client, idOrRef);
    if (!propertyId) return null;

    const { error } = await client
      .from('properties')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', propertyId);

    if (error) {
      throw new Error(error.message);
    }

    return fetchSingleProperty(client, propertyId);
  }

  async deleteProperty(accessToken: string, idOrRef: string): Promise<boolean> {
    const client = createUserScopedClient(accessToken);
    const propertyId = await resolvePropertyUuid(client, idOrRef);
    if (!propertyId) return false;

    const { error } = await client.from('properties').delete().eq('id', propertyId);
    if (error) {
      throw new Error(error.message);
    }
    return true;
  }

  async uploadPropertyImage(
    accessToken: string,
    file: { buffer: Buffer; originalname: string; mimetype: string }
  ): Promise<{ url: string; path: string }> {
    const client = createUserScopedClient(accessToken);
    const extMap: Record<string, string> = {
      'image/jpeg': 'jpg',
      'image/jpg': 'jpg',
      'image/png': 'png',
      'image/webp': 'webp',
      'image/gif': 'gif',
    };
    const ext = extMap[file.mimetype] || 'jpg';
    const safeName = file.originalname
      .toLowerCase()
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-z0-9-_]+/g, '-')
      .slice(0, 40) || 'property-photo';
    const filePath = `listings/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}.${ext}`;

    const { error } = await client.storage
      .from('property-images')
      .upload(filePath, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });

    if (error) {
      throw new Error(`Image upload failed: ${error.message}`);
    }

    const { data: publicUrlData } = client.storage.from('property-images').getPublicUrl(filePath);
    return {
      url: publicUrlData.publicUrl,
      path: filePath,
    };
  }

  async listAdminLeads(accessToken: string): Promise<LeadRecord[]> {
    const client = createUserScopedClient(accessToken);
    const { data, error } = await client
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) {
      throw new Error(`Failed to fetch leads: ${error.message}`);
    }

    return (data || []).map((row) => ({
      id: row.id,
      propertyId: row.property_id || undefined,
      propertyTitle: row.property_title || undefined,
      name: row.name,
      phone: row.phone,
      email: row.email || undefined,
      area: row.area || undefined,
      budget: row.budget || undefined,
      message: row.message || '',
      preferredVisitDate: row.preferred_visit_date || undefined,
      status: row.status || 'new',
      createdAt: row.created_at,
    }));
  }
}
