import { getSessionToken } from './session';
import type { ApiResponse } from '@/types/product';

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

/**
 * Llama al backend desde el servidor de Next.js adjuntando el token de la sesión.
 * El token vive en una cookie httpOnly y nunca se expone al JavaScript del navegador.
 */
export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await getSessionToken();
  const headers = new Headers(init.headers);
  if (init.body) headers.set('Content-Type', 'application/json');
  if (token) headers.set('Authorization', `Bearer ${token}`);

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { ...init, headers, cache: 'no-store' });
  } catch {
    throw new ApiError('No se pudo conectar con el servidor', 503);
  }

  const body = (await res.json().catch(() => null)) as ApiResponse<T> | null;
  if (!res.ok || !body?.success) {
    throw new ApiError(body?.message || 'Error inesperado del servidor', res.status);
  }
  return body.data;
}
