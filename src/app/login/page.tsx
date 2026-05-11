'use client';

import { useActionState, useState } from 'react';
import { Icon } from '@/components/icons';
import { PotrosLogo } from '@/components/potros-logo';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { signInWithMagicLink, type SignInResult } from './actions';

export default function LoginPage() {
  const [sentEmail, setSentEmail] = useState('');

  const [result, formAction, isPending] = useActionState<SignInResult | null, FormData>(
    async (_prev, formData) => {
      const localPart = String(formData.get('emailLocal') ?? '').toLowerCase();
      const out = await signInWithMagicLink(formData);
      if (out.ok) setSentEmail(`${localPart}@potros.itson.edu.mx`);
      return out;
    },
    null,
  );

  const sent = result?.ok === true;
  const error = result && result.ok === false ? result.error : null;

  if (sent) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'var(--bg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
        }}
      >
        <Card style={{ maxWidth: 420, width: '100%', padding: 32, textAlign: 'center' }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 22,
              margin: '0 auto 18px',
              background: 'var(--potros-yellow)',
              color: 'var(--itson-blue-900)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-3)',
            }}
          >
            <Icon name="mail" size={32} stroke={1.8} />
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.4 }}>
            Revisa tu correo
          </div>
          <div
            style={{
              fontSize: 14,
              color: 'var(--text-2)',
              marginTop: 8,
              lineHeight: 1.5,
            }}
          >
            Enviamos un enlace a{' '}
            <span className="sd-mono" style={{ color: 'var(--text)' }}>
              {sentEmail}
            </span>
            . Caduca en 10 minutos.
          </div>
          <div style={{ marginTop: 18 }}>
            <Button variant="ghost" size="sm" onClick={() => window.location.reload()}>
              ← Cambiar correo
            </Button>
          </div>
        </Card>
      </div>
    );
  }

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
            Inicia sesión
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-2)', marginTop: 6 }}>
            Te mandamos un enlace mágico al correo. Sin contraseña.
          </div>

          <form
            action={formAction}
            style={{
              marginTop: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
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
            <Button
              type="submit"
              variant="primary"
              disabled={isPending}
              icon={<Icon name="send" size={18} />}
            >
              {isPending ? 'Enviando…' : 'Enviar enlace mágico'}
            </Button>
          </form>

          <div
            style={{
              fontSize: 11.5,
              color: 'var(--text-3)',
              textAlign: 'center',
              lineHeight: 1.5,
              marginTop: 20,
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
