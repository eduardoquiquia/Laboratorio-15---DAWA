'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { API_URL } from '@/lib/api';
import { SESSION_COOKIE, SESSION_MAX_AGE } from '@/lib/jwt';
import type { ApiResponse } from '@/types/product';
import type { AuthUser } from '@/types/user';

export interface AuthFormState {
  error?: string;
  values?: Record<string, string>;
}

const USERNAME_REGEX = /^[A-Za-z0-9_.]{3,30}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function field(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === 'string' ? value : '';
}

/** Solo permite redirecciones internas para evitar redirecciones abiertas. */
function safeNext(next: string) {
  return next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/login') && !next.startsWith('/register')
    ? next
    : '/';
}

async function authenticate(path: string, payload: Record<string, string>) {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/auth/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });
  } catch {
    return { error: 'No se pudo conectar con el servidor. Inténtalo más tarde.' };
  }

  const body = (await res.json().catch(() => null)) as ApiResponse<{ token: string; user: AuthUser }> | null;
  if (!res.ok || !body?.success) {
    return { error: body?.message || 'No se pudo completar la solicitud' };
  }

  const store = await cookies();
  store.set(SESSION_COOKIE, body.data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
  return { user: body.data.user };
}

export async function loginAction(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const identifier = field(formData, 'identifier').trim();
  const password = field(formData, 'password');
  const values = { identifier };

  if (!identifier || !password) {
    return { error: 'Ingresa tu usuario y contraseña', values };
  }
  if (identifier.length > 120 || password.length > 64) {
    return { error: 'Usuario o contraseña incorrectos', values };
  }

  const result = await authenticate('login', { identifier, password });
  if (result.error) return { error: result.error, values };

  redirect(safeNext(field(formData, 'next')));
}

export async function registerAction(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const username = field(formData, 'username').trim();
  const email = field(formData, 'email').trim().toLowerCase();
  const password = field(formData, 'password');
  const confirm = field(formData, 'confirm');
  const values = { username, email };

  if (!USERNAME_REGEX.test(username)) {
    return { error: 'El usuario debe tener entre 3 y 30 caracteres: letras, números, punto o guion bajo', values };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 120) {
    return { error: 'Ingresa un correo electrónico válido', values };
  }
  if (password.length < 8 || password.length > 64 || /\s/.test(password) ||
      !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return { error: 'La contraseña debe tener entre 8 y 64 caracteres, sin espacios, con al menos una letra y un número', values };
  }
  if (password !== confirm) {
    return { error: 'Las contraseñas no coinciden', values };
  }

  const result = await authenticate('register', { username, email, password });
  if (result.error) return { error: result.error, values };

  redirect('/');
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect('/login');
}
