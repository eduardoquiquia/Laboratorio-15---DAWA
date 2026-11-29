import Link from 'next/link';
import Logo from '@/components/Logo';

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}

export default function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className="flex min-h-[calc(100vh-4rem-7rem)] items-center justify-center px-4 py-16">
      <div className="panel w-full max-w-md px-8 py-10 sm:px-10 sm:py-12">
        <div className="mb-8 text-center">
          <Link href="/login" className="mb-6 inline-flex" aria-label="Mini Marketplace">
            <Logo size="lg" />
          </Link>
          <h1 className="text-3xl font-semibold tracking-tight text-carbon">{title}</h1>
          <p className="mt-2 text-[15px] text-platino">{subtitle}</p>
        </div>
        {children}
        <p className="mt-8 text-center text-sm text-platino">{footer}</p>
      </div>
    </div>
  );
}
