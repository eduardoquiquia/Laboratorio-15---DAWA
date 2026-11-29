'use client';

import { useActionState } from 'react';
import { registerAction, type AuthFormState } from '@/app/actions/auth';
import FormAlert from './FormAlert';
import PasswordInput from './PasswordInput';

export default function RegisterForm() {
  const [state, formAction, pending] = useActionState<AuthFormState, FormData>(registerAction, {});

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <FormAlert message={state.error} />

      <div>
        <label htmlFor="username" className="field-label">Usuario</label>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          required
          minLength={3}
          maxLength={30}
          pattern="[A-Za-z0-9_.]{3,30}"
          defaultValue={state.values?.username}
          placeholder="Ej. maria.lopez"
          className="field-input"
        />
      </div>

      <div>
        <label htmlFor="email" className="field-label">Correo electrónico</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={120}
          defaultValue={state.values?.email}
          placeholder="nombre@correo.com"
          className="field-input"
        />
      </div>

      <div>
        <label htmlFor="password" className="field-label">Contraseña</label>
        <PasswordInput
          id="password"
          name="password"
          autoComplete="new-password"
          required
          minLength={8}
          maxLength={64}
          placeholder="Mínimo 8 caracteres"
          aria-describedby="password-hint"
        />
        <p id="password-hint" className="mt-1.5 text-xs text-platino">
          Entre 8 y 64 caracteres, con al menos una letra y un número.
        </p>
      </div>

      <div>
        <label htmlFor="confirm" className="field-label">Confirmar contraseña</label>
        <PasswordInput
          id="confirm"
          name="confirm"
          autoComplete="new-password"
          required
          minLength={8}
          maxLength={64}
          placeholder="Repite tu contraseña"
        />
      </div>

      <button type="submit" disabled={pending} className="btn-primary w-full py-3 text-[15px]">
        {pending ? 'Creando cuenta…' : 'Crear cuenta'}
      </button>
    </form>
  );
}
