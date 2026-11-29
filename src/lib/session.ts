import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SESSION_COOKIE, verifySessionToken } from './jwt';
import type { SessionUser } from '@/types/user';

export async function getSessionToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(SESSION_COOKIE)?.value ?? null;
}

export async function getSession(): Promise<SessionUser | null> {
  const token = await getSessionToken();
  return token ? verifySessionToken(token) : null;
}

/** Comprobación en el servidor (además del proxy): exige sesión y, opcionalmente, rol ADMIN. */
export async function requireSession(options: { admin?: boolean } = {}): Promise<SessionUser> {
  const session = await getSession();
  if (!session) redirect('/login');
  if (options.admin && session.role !== 'ADMIN') redirect('/?acceso=denegado');
  return session;
}
