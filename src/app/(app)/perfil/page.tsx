'use client';

import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusPill } from '@/components/ui/status-pill';
import { Icon } from '@/components/icons';
import { ThemeSwitcher } from '@/components/perfil/theme-switcher';
import { useStore } from '@/lib/store';
import { signOut } from '@/app/login/actions';

export default function PerfilPage() {
  const { state } = useStore();
  const initials = state.user.name
    .split(' ')
    .map((n) => n[0])
    .filter((c): c is string => Boolean(c))
    .slice(0, 2)
    .join('');

  return (
    <>
      <PageHeader title="Perfil" subtitle="Tu cuenta y preferencias" />
      <Container style={{ paddingTop: 16, paddingBottom: 32 }}>
        <div
          className="perfil-grid"
          style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 14 }}
        >
          <style>{`
            @media (min-width: 960px) {
              .perfil-grid { grid-template-columns: 1fr 1fr !important; gap: 24px !important; }
            }
          `}</style>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Card>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 18,
                    background: 'var(--itson-blue)',
                    color: 'var(--potros-yellow)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: 22,
                    letterSpacing: -0.5,
                    boxShadow: 'var(--shadow-2)',
                  }}
                >
                  {initials}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: -0.3 }}>
                    {state.user.name}
                  </div>
                  <div className="sd-mono" style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>
                    {state.user.email || `${state.user.studentId}@potros.itson.edu.mx`}
                  </div>
                </div>
              </div>
              <div style={{ height: 1, background: 'var(--border)', margin: '14px -16px' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 13, color: 'var(--text-2)' }}>Estado de verificación</div>
                <StatusPill status={state.user.verification} size="sm" />
              </div>
            </Card>

            <Card>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Tema</div>
              <ThemeSwitcher />
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 8 }}>
                "Sistema" sigue la configuración de tu sistema operativo.
              </div>
            </Card>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Card>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Tus estadísticas</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                {[
                  { n: '24',  l: 'Reservas' },
                  { n: '0',   l: 'No-shows' },
                  { n: '92%', l: 'Asistencia' },
                ].map((x) => (
                  <div
                    key={x.l}
                    style={{
                      background: 'var(--surface-sunk)',
                      borderRadius: 12,
                      padding: '12px 8px',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      className="sd-mono"
                      style={{
                        fontSize: 22,
                        fontWeight: 700,
                        letterSpacing: -0.5,
                        color: 'var(--itson-blue)',
                      }}
                    >
                      {x.n}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{x.l}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Reglamento</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.5 }}>
                Tres no-shows consecutivos bloquean tu cuenta por 14 días. Cancela con
                anticipación si no vas a poder ir.
              </div>
            </Card>

            <form action={signOut}>
              <Button
                type="submit"
                variant="danger"
                size="md"
                icon={<Icon name="ban" size={16} />}
              >
                Cerrar sesión
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </>
  );
}
