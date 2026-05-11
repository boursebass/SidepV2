'use client';

import { useActionState, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/icons';
import { PotrosLogo } from '@/components/potros-logo';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { signInWithPassword, signUpWithPassword, type AuthResult } from './actions';

type Mode = 'signin' | 'signup';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('signin');

  const [result, formAction, isPending] = useActionState<AuthResult | null, FormData>(
    async (_prev, formData) => {
      const action = mode === 'signin' ? signInWithPassword : signUpWithPassword;
      const out = await action(formData);
      if (out.ok) {
        // Pequeño delay para que la sesión cookie se establezca
        router.refresh();
        router.push('/reservar');
      }
      return out;
    },
    null,
  );

  const error = result && result.ok === false ? result.error : null;
  const signupSuccess = result?.ok && result.mode === 'signup';

  return (
    <div
      className="login-grid"
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr',
        background: 'var(--bg)',
      }}
    >
      <style>{`
        @media (min-width: 960px) {
          .login-grid { grid-template-columns: 1fr 1fr !important; }
          .login-brand { display: flex !important; }
        }
      `}</style>

      <div
        className="login-brand"
        style={{
          display: 'none',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'var(--itson-blue)',
          color: '#fff',
          padding: 48,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <svg
          viewBox="0 0 600 800"
          style={{ position: 'absolute', inset: 0, opacity: 0.18, height: '100%', width: '100%' }}
        >
          <rect x="60" y="80" width="480" height="640" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <line x1="60" y1="400" x2="540" y2="400" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="300" cy="400" r="80" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <rect x="60" y="240" width="160" height="320" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <rect x="380" y="240" width="160" height="320" stroke="#FFFFFF" strokeWidth="2" fill="none" />
        </svg>

        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 18 }}>
          <PotrosLogo variant="cyan" size={96} priority />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.5 }}>SIDEP</div>
            <div style={{ fontSize: 13, opacity: 0.75, whiteSpace: 'nowrap' }}>
              Sistema de reservas deportivas
            </div>
          </div>
        </div>

        <div style={{ position: 'relative', maxWidth: 460 }}>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1, lineHeight: 1.05 }}>
            Tus canchas, en{' '}
            <span style={{ color: 'var(--potros-yellow)' }}>tres clicks</span>.
          </div>
          <div style={{ fontSize: 16, opacity: 0.85, marginTop: 14, lineHeight: 1.5 }}>
            Verifica tu cuenta una vez y reserva el resto del semestre sin esperar
            aprobaciones.
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            display: 'flex',
            gap: 24,
            fontSize: 12.5,
            opacity: 0.75,
          }}
        >
          <span>Campus Sur</span>
          <span>·</span>
          <span>Campus Centro</span>
          <span>·</span>
          <span>8 deportes</span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px 24px 60px',
        }}
      >
        <div style={{ width: '100%', maxWidth: 420 }}>
          <div
            className="login-mob-brand"
            style={{
              alignItems: 'center',
              gap: 14,
              marginBottom: 24,
            }}
          >
            <PotrosLogo variant="cyan" size={64} priority />
            <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}>
              SIDEP
            </div>
          </div>
          <style>{`
            .login-mob-brand { display: flex; }
            @media (min-width: 960px) {
              .login-mob-brand { display: none; }
            }
          `}</style>

          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.1 }}>
            {mode === 'signin' ? 'Inicia sesión' : 'Crea tu cuenta'}
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-2)', marginTop: 6 }}>
            {mode === 'signin'
              ? 'Con tu correo institucional y contraseña.'
              : 'Solo correos @potros.itson.edu.mx.'}
          </div>

          <form
            action={formAction}
            key={mode}
            style={{
              marginTop: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            {mode === 'signup' && (
              <Field label="Nombre completo">
                <Input
                  name="fullName"
                  placeholder="Sebastián Sánchez"
                  prefix={<Icon name="user" size={18} />}
                  autoComplete="name"
                  required
                  minLength={2}
                />
              </Field>
            )}

            <Field
              label="Correo institucional"
              hint="Solo el usuario, sin @potros.itson.edu.mx"
            >
              <Input
                name="emailLocal"
                placeholder="sebastian.sanchez261121"
                prefix={<Icon name="mail" size={18} />}
                suffix={
                  <span
                    className="sd-mono"
                    style={{ fontSize: 13.5, color: 'var(--text-3)' }}
                  >
                    @potros.itson.edu.mx
                  </span>
                }
                autoComplete="username"
                pattern="[a-zA-Z0-9._-]+"
                required
              />
            </Field>

            <Field
              label="Contraseña"
              hint={mode === 'signup' ? 'Mínimo 8 caracteres' : undefined}
            >
              <Input
                name="password"
                type="password"
                placeholder="••••••••"
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                required
                minLength={8}
              />
            </Field>

            {error && (
              <div
                style={{
                  background: 'var(--danger-50)',
                  color: 'var(--danger)',
                  borderRadius: 10,
                  padding: '10px 12px',
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {error}
              </div>
            )}

            {signupSuccess && (
              <div
                style={{
                  background: 'var(--success-50)',
                  color: 'var(--success)',
                  borderRadius: 10,
                  padding: '10px 12px',
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                Cuenta creada. Entrando…
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              disabled={isPending}
              icon={<Icon name={mode === 'signin' ? 'arrowRight' : 'check'} size={18} />}
            >
              {isPending
                ? mode === 'signin'
                  ? 'Entrando…'
                  : 'Creando cuenta…'
                : mode === 'signin'
                  ? 'Entrar'
                  : 'Crear cuenta'}
            </Button>
          </form>

          <div
            style={{
              fontSize: 13,
              color: 'var(--text-2)',
              textAlign: 'center',
              marginTop: 18,
            }}
          >
            {mode === 'signin' ? (
              <>
                ¿No tienes cuenta?{' '}
                <button
                  onClick={() => setMode('signup')}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--itson-blue)',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontSize: 13,
                    padding: 0,
                    fontFamily: 'inherit',
                  }}
                >
                  Regístrate
                </button>
              </>
            ) : (
              <>
                ¿Ya tienes cuenta?{' '}
                <button
                  onClick={() => setMode('signin')}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--itson-blue)',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontSize: 13,
                    padding: 0,
                    fontFamily: 'inherit',
                  }}
                >
                  Inicia sesión
                </button>
              </>
            )}
          </div>

          <div
            style={{
              fontSize: 11.5,
              color: 'var(--text-3)',
              textAlign: 'center',
              lineHeight: 1.5,
              marginTop: 16,
            }}
          >
            Al continuar aceptas el <u>reglamento de uso</u> de instalaciones
            deportivas ITSON.
          </div>
        </div>
      </div>
    </div>
  );
}
