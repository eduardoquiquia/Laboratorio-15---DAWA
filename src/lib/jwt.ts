import { jwtVerify } from 'jose';
import type { Role, SessionUser } from '@/types/user';

export const SESSION_COOKIE = 'mm_session';
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 horas, igual que JWT_EXPIRES_IN del backend

const ROLES: Role[] = ['CUSTOMER', 'ADMIN'];

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET no está configurado en el frontend');
  return new TextEncoder().encode(secret);
}

/**
 * Verifica la firma y expiración del token emitido por el backend.
 * No depende de next/headers, por lo que también se usa en proxy.ts.
 */
export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(), { algorithms: ['HS256'] });
    const id = Number(payload.sub);
    const role = payload.role as Role;
    if (!Number.isInteger(id) || typeof payload.username !== 'string' || !ROLES.includes(role)) {
      return null;
    }
    return { id, username: payload.username, role };
  } catch {
    return null;
  }
}
