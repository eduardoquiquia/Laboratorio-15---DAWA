import type { Metadata } from 'next';
import Link from 'next/link';
import AuthCard from '@/components/auth/AuthCard';
import RegisterForm from '@/components/auth/RegisterForm';

export const metadata: Metadata = { title: 'Crear cuenta · Mini Marketplace' };

export default function RegisterPage() {
  return (
    <AuthCard
      title="Crear cuenta"
      subtitle="Regístrate en segundos y descubre nuestros productos."
      footer={
        <>
          ¿Ya tienes una cuenta?{' '}
          <Link href="/login" className="link-tec font-medium">Iniciar sesión</Link>
        </>
      }
    >
      <RegisterForm />
    </AuthCard>
  );
}
