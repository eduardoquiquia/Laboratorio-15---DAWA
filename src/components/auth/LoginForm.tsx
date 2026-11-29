'use client';

import { useActionState } from 'react';
import { loginAction, type AuthFormState } from '@/app/actions/auth';
import FormAlert from './FormAlert';
import PasswordInput from './PasswordInput';

export default function LoginForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState<AuthFormState, FormData>(loginAction, {});

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="next" value={next ?? '/'} />
      <FormAlert message={state.error} />

      <div>
        <label htmlFor="identifier" className="field-label">Usuario o correo electrónico</label>
        <input
          id="identifier"
          name="identifier"
          type="text"
          autoComplete="username"
          required
          maxLength={120}
          defaultValue={state.values?.identifier}
          placeholder="Tu usuario"
          className="field-input"
        />
      </div>

      <div>
        <label htmlFor="password" className="field-label">Contraseña</label>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="current-password"
          required
          maxLength={64}
          placeholder="••••••••"
        />
      </div>

      <button type="submit" disabled={pending} className="btn-primary w-full py-3 text-[15px]">
        {pending ? 'Ingresando…' : 'Iniciar sesión'}
      </button>
    </form>
  );
}
