export const SUPER_ADMIN_CREDENTIALS = {
  username: 'propertiesnammanilam@gmail.com',
  password: 'NammaNilamProperties@9696*',
  role: 'super_admin' as const,
  name: 'Namma Nilam Super Admin'
};

const STORAGE_KEY = 'nn_super_admin_auth';

export interface SuperAdminSession {
  email: string;
  name: string;
  role: 'super_admin';
  loginTime: string;
}

export const getStoredSuperAdminSession = (): SuperAdminSession | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.email === SUPER_ADMIN_CREDENTIALS.username) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
};

export const saveSuperAdminSession = (session: SuperAdminSession): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch (err) {
    console.error('Failed to persist admin session', err);
  }
};

export const clearSuperAdminSession = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear admin session', err);
  }
};

export const validateSuperAdminCredentials = (username: string, password: string): boolean => {
  const cleanUser = username.trim().toLowerCase();
  const targetUser = SUPER_ADMIN_CREDENTIALS.username.trim().toLowerCase();
  
  return cleanUser === targetUser && password === SUPER_ADMIN_CREDENTIALS.password;
};
