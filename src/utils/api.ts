import { Property } from '../types';

export interface OwnerUser {
  id: string;
  email: string;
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

async function parseJsonSafe(res: Response): Promise<Record<string, unknown>> {
  try {
    return (await res.json()) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export async function fetchPublicProperties(): Promise<{ properties: Property[]; source: string }> {
  const res = await fetch('/api/properties', {
    credentials: 'same-origin',
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(String(data.error || 'Failed to load properties.'));
  }
  return {
    properties: (data.properties as Property[]) || [],
    source: String(data.source || 'supabase'),
  };
}

export async function trackPropertyView(propertyId: string): Promise<void> {
  try {
    await fetch(`/api/properties/${encodeURIComponent(propertyId)}/view`, {
      method: 'POST',
      credentials: 'same-origin',
    });
  } catch {
    // Non-blocking analytics call
  }
}

export async function submitPublicInquiry(payload: {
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
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await parseJsonSafe(res);
    throw new Error(String(data.error || 'Failed to submit inquiry.'));
  }
}

export async function fetchOwnerSession(): Promise<{ authenticated: boolean; user?: OwnerUser }> {
  const res = await fetch('/api/auth/session', {
    credentials: 'same-origin',
    cache: 'no-store',
  });
  if (!res.ok) {
    return { authenticated: false };
  }
  const data = await parseJsonSafe(res);
  return {
    authenticated: Boolean(data.authenticated),
    user: data.user as OwnerUser | undefined,
  };
}

export async function loginOwner(email: string, password: string): Promise<OwnerUser> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ email, password }),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok || !data.authenticated) {
    if (data.error) {
      throw new Error(String(data.error));
    }
    if (res.status === 404 || res.status === 405 || res.status >= 500) {
      throw new Error(`Authentication service unavailable (HTTP ${res.status}).`);
    }
    throw new Error('Invalid credentials.');
  }
  return data.user as OwnerUser;
}

export async function logoutOwner(): Promise<void> {
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'same-origin',
  });
}

export async function fetchAdminProperties(): Promise<Property[]> {
  const res = await fetch('/api/admin/properties', {
    credentials: 'same-origin',
    cache: 'no-store',
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(String(data.error || 'Unauthorized or failed to load properties.'));
  }
  return (data.properties as Property[]) || [];
}

export async function createAdminProperty(property: Partial<Property>): Promise<Property> {
  const res = await fetch('/api/admin/properties', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify(property),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(String(data.error || 'Failed to create property.'));
  }
  return data.property as Property;
}

export async function updateAdminProperty(id: string, property: Partial<Property>): Promise<Property> {
  const res = await fetch(`/api/admin/properties/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify(property),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(String(data.error || 'Failed to update property.'));
  }
  return data.property as Property;
}

export async function updateAdminPropertyStatus(id: string, status: Property['status']): Promise<Property> {
  const res = await fetch(`/api/admin/properties/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: JSON.stringify({ status }),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(String(data.error || 'Failed to update status.'));
  }
  return data.property as Property;
}

export async function deleteAdminProperty(id: string): Promise<void> {
  const res = await fetch(`/api/admin/properties/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    credentials: 'same-origin',
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(String(data.error || 'Failed to delete property.'));
  }
}

export async function uploadAdminPropertyImage(file: File): Promise<{ url: string; path: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const res = await fetch('/api/admin/upload', {
    method: 'POST',
    credentials: 'same-origin',
    body: formData,
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(String(data.error || 'Image upload failed.'));
  }
  return {
    url: String(data.url),
    path: String(data.path || ''),
  };
}

export async function fetchAdminLeads(): Promise<LeadRecord[]> {
  const res = await fetch('/api/admin/leads', {
    credentials: 'same-origin',
    cache: 'no-store',
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(String(data.error || 'Failed to fetch inquiries.'));
  }
  return (data.leads as LeadRecord[]) || [];
}
