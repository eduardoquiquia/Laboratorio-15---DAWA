import type { Metadata } from 'next';
import Link from 'next/link';
import AuthCard from '@/components/auth/AuthCard';
import LoginForm from '@/components/auth/LoginForm';

export const metadata: Metadata = { title: 'Iniciar sesión · Mini Marketplace' };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <AuthCard
      title="Iniciar sesión"
      subtitle="Accede a tu cuenta para explorar el catálogo."
      footer={
        <>
          ¿Aún no tienes cuenta?{' '}
          <Link href="/register" className="link-tec font-medium">Crear una cuenta</Link>
        </>
      }
    >
      <LoginForm next={typeof next === 'string' ? next : undefined} />
    </AuthCard>
  );
}
