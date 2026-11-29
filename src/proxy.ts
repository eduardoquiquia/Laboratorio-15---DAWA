import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/jwt';

/**
 * Control de acceso por rol (antes llamado "middleware" en Next.js < 16).
 *
 * | Rol       | Páginas permitidas                 |
 * |-----------|------------------------------------|
 * | Invitado  | /login, /register                  |
 * | CUSTOMER  | /, /products/[id]                  |
 * | ADMIN     | /, /products/[id], /admin          |
 *
 * El backend vuelve a validar el token y el rol en cada endpoint:
 * esta capa solo evita mostrar páginas a quien no corresponde.
 */
const AUTH_PAGES = ['/login', '/register'];

const ROLE_PAGES: Record<string, RegExp[]> = {
  CUSTOMER: [/^\/$/, /^\/products\/[^/]+\/?$/],
  ADMIN: [/^\/$/, /^\/products\/[^/]+\/?$/, /^\/admin(\/.*)?$/],
};

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (AUTH_PAGES.includes(pathname)) {
    // Un usuario autenticado no necesita volver a iniciar sesión.
    return session ? NextResponse.redirect(new URL('/', request.url)) : NextResponse.next();
  }

  if (!session) {
    const loginUrl = new URL('/login', request.url);
    if (pathname !== '/') loginUrl.searchParams.set('next', pathname + search);
    const response = NextResponse.redirect(loginUrl);
    // Token inválido o expirado: se elimina para no reintentar con él.
    if (token) response.cookies.delete(SESSION_COOKIE);
    return response;
  }

  const allowed = ROLE_PAGES[session.role]?.some((pattern) => pattern.test(pathname));
  if (!allowed) {
    const deniedUrl = new URL('/', request.url);
    deniedUrl.searchParams.set('acceso', 'denegado');
    return NextResponse.redirect(deniedUrl);
  }

  return NextResponse.next();
}

export const config = {
  // Excluye recursos estáticos para no bloquear CSS, JS ni imágenes.
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
