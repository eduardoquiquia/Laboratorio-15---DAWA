import Link from 'next/link';
import { getSession } from '@/lib/session';
import { logoutAction } from '@/app/actions/auth';
import Logo from './Logo';

export default async function Navbar() {
  const session = await getSession();

  return (
    <nav className="sticky top-0 z-40 border-b border-plata-borde/70 bg-blanco/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Mini Marketplace, inicio">
          <Logo />
        </Link>

        <div className="flex items-center gap-1 text-sm sm:gap-2">
          {session ? (
            <>
              <Link href="/" className="whitespace-nowrap rounded-full px-3 py-2 text-tec transition-colors hover:bg-plata">
                Catálogo
              </Link>
              {session.role === 'ADMIN' && (
                <Link href="/admin" className="whitespace-nowrap rounded-full px-3 py-2 text-tec transition-colors hover:bg-plata">
                  Administración
                </Link>
              )}
              <span className="mx-1 hidden h-5 w-px bg-plata-borde sm:block" aria-hidden />
              <span className="hidden items-center gap-2 px-2 text-platino md:inline-flex">
                <span className="font-medium text-carbon">{session.username}</span>
                <span className="rounded-full bg-plata px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-platino">
                  {session.role === 'ADMIN' ? 'Admin' : 'Cliente'}
                </span>
              </span>
              <form action={logoutAction}>
                <button type="submit" className="whitespace-nowrap rounded-full px-3 py-2 text-tec transition-colors hover:bg-plata">
                  Cerrar sesión
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="whitespace-nowrap rounded-full px-3 py-2 text-tec transition-colors hover:bg-plata">
                Iniciar sesión
              </Link>
              <Link href="/register" className="btn-primary whitespace-nowrap px-4 py-2">
                Crear cuenta
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
