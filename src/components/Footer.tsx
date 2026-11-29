import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-plata-borde/70 bg-blanco">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Logo />
        <div className="space-y-1 text-xs text-platino sm:text-right">
          <p>© {year} Mini Marketplace. Todos los derechos reservados.</p>
          <p>Laboratorio 15 · Desarrollo de Aplicaciones Web Avanzado</p>
        </div>
      </div>
    </footer>
  );
}
