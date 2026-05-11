'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Icon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StatusPill } from '@/components/ui/status-pill';
import { QR } from '@/components/ui/qr';
import { CAMPUSES, SPORTS, findFacility } from '@/lib/data';
import { useStore } from '@/lib/store';

/**
 * Vive FUERA del route group (app) para escapar del shell.
 * Layout: en desktop ≥960px, split 1fr/1fr (banner | card). En móvil, stack
 * vertical compacto que cabe en viewport sin scroll.
 */
export default function ReservaConfirmadaPage() {
  const router = useRouter();
  const { state, resetDraft } = useStore();
  const { facility, slot } = state.draft;
  const facInfo = facility ? findFacility(facility) : undefined;

  useEffect(() => {
    if (!facInfo || !slot) router.replace('/reservar');
  }, [facInfo, slot, router]);

  if (!facInfo || !slot) return null;

  const campusInfo = CAMPUSES.find((c) => c.id === facInfo.campus);
  const sportInfo = SPORTS.find((s) => s.id === facInfo.sport);
  const verification = state.user.verification;
  const status =
    verification === 'verificado'
      ? 'auto_approved'
      : verification === 'foto_basica'
        ? 'pending_review'
        : 'pending_review';

  const tokenHash = `SDP-${slot.replace(':', '')}-${facInfo.id.slice(-3).toUpperCase()}`;

  return (
    <div
      className="cf-root"
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        display: 'grid',
        gridTemplateColumns: '1fr',
      }}
    >
      <style>{`
        @media (min-width: 960px) {
          .cf-root  { grid-template-columns: 1fr 1fr !important; }
          .cf-hero  { min-height: 100vh; padding: 48px !important; height: 100vh; }
          .cf-hero-icon { width: 96px !important; height: 96px !important; border-radius: 28px !important; }
          .cf-hero-title { font-size: 38px !important; }
          .cf-hero-sub { font-size: 16px !important; }
          .cf-form-wrap { padding: 48px 32px !important; }
        }
      `}</style>

      <div
        className="cf-hero"
        style={{
          background: 'var(--itson-blue)',
          color: '#fff',
          padding: '32px 24px 28px',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 12,
        }}
      >
        <svg
          viewBox="0 0 600 800"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: 'absolute', inset: 0, opacity: 0.16 }}
        >
          <circle cx="-40" cy="-40" r="240" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <circle cx="640" cy="840" r="280" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
          <circle cx="300" cy="400" r="160" stroke="#FFFFFF" strokeWidth="1" fill="none" opacity="0.6" />
        </svg>

        <div
          className="cf-hero-icon"
          style={{
            position: 'relative',
            width: 72,
            height: 72,
            borderRadius: 22,
            background: 'var(--potros-yellow)',
            color: 'var(--itson-blue-900)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 12px 32px rgba(255, 209, 0, 0.35)',
          }}
        >
          <Icon name="check" size={38} stroke={2.6} />
        </div>
        <div
          className="cf-hero-title"
          style={{ position: 'relative', fontSize: 24, fontWeight: 700, letterSpacing: -0.5, marginTop: 4 }}
        >
          {status === 'auto_approved' ? '¡Reserva confirmada!' : 'Solicitud enviada'}
        </div>
        <div
          className="cf-hero-sub"
          style={{ position: 'relative', fontSize: 13, opacity: 0.85, maxWidth: 360 }}
        >
          {status === 'auto_approved'
            ? 'Tu QR ya es válido. Muéstralo al staff en la entrada.'
            : 'Tu reserva queda en revisión por staff. Te avisaremos por correo.'}
        </div>
      </div>

      <div
        className="cf-form-wrap"
        style={{
          padding: '24px 16px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ width: '100%', maxWidth: 440, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card padded={false} style={{ overflow: 'hidden' }}>
            <div style={{ padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 11,
                      color: 'var(--text-3)',
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      textTransform: 'uppercase',
                    }}
                  >
                    {sportInfo?.name} · {campusInfo?.name}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.3, marginTop: 4 }}>
                    {facInfo.name}
                  </div>
                </div>
                <StatusPill status={status} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 14 }}>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      color: 'var(--text-3)',
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      textTransform: 'uppercase',
                    }}
                  >
                    Fecha
                  </div>
                  <div style={{ fontSize: 14.5, fontWeight: 700, marginTop: 3 }}>Hoy</div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      color: 'var(--text-3)',
                      fontWeight: 600,
                      letterSpacing: 0.5,
                      textTransform: 'uppercase',
                    }}
                  >
                    Horario
                  </div>
                  <div className="sd-mono" style={{ fontSize: 14.5, fontWeight: 700, marginTop: 3 }}>
                    {slot}
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                position: 'relative',
                height: 1,
                margin: '0 16px',
                background: 'repeating-linear-gradient(90deg, var(--border) 0 6px, transparent 6px 12px)',
              }}
            >
              <div style={{ position: 'absolute', left: -22, top: -10, width: 20, height: 20, borderRadius: 999, background: 'var(--bg)' }} />
              <div style={{ position: 'absolute', right: -22, top: -10, width: 20, height: 20, borderRadius: 999, background: 'var(--bg)' }} />
            </div>

            <div
              style={{
                padding: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              {status === 'auto_approved' ? (
                <>
                  <QR seed={tokenHash} size={170} />
                  <div className="sd-mono" style={{ fontSize: 11.5, color: 'var(--text-3)', letterSpacing: 1 }}>
                    {tokenHash}
                  </div>
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '8px 0 4px' }}>
                  <Icon name="clock" size={36} style={{ color: 'var(--warning)' }} />
                  <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 8, lineHeight: 1.5 }}>
                    El QR aparecerá cuando un admin apruebe tu solicitud.
                    <br />
                    Tiempo estimado: <b>menos de 2h</b>.
                  </div>
                </div>
              )}
            </div>
          </Card>

          <div style={{ display: 'flex', gap: 10 }}>
            <Button
              variant="secondary"
              size="md"
              icon={<Icon name="plus" size={16} />}
              onClick={() => {
                resetDraft();
                router.push('/reservar');
              }}
            >
              Otra reserva
            </Button>
            <Link
              href="/reservas"
              onClick={() => resetDraft()}
              style={{ flex: 1, textDecoration: 'none' }}
            >
              <Button variant="primary" size="md" icon={<Icon name="ticket" size={16} />}>
                Ver mis reservas
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
