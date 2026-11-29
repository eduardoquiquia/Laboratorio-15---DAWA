import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Mini Marketplace',
  description: 'Catálogo de productos tecnológicos',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col bg-blanco">
        <Navbar />
        <main className="flex-1 bg-blanco">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
