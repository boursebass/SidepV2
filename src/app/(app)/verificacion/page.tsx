'use client';

import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusPill } from '@/components/ui/status-pill';
import { PhotoTile } from '@/components/ui/photo-tile';
import { Icon } from '@/components/icons';
import { useStore } from '@/lib/store';

export default function VerificacionPage() {
  const { state, setVerification } = useStore();
  const status = state.user.verification;

  return (
    <>
      <PageHeader
        title="Verificación"
        subtitle={
          status === 'sin_fotos'
            ? 'Sube tus fotos para reservar'
            : status === 'foto_basica'
              ? 'Tu solicitud está en revisión'
              : 'Cuenta verificada'
        }
      />
      <Container style={{ paddingTop: 16, paddingBottom: 32 }}>
        {/* Demo controls — REMOVER en Bloque 8 */}
        <div
          style={{
            background: 'var(--surface-sunk)',
            borderRadius: 10,
            padding: 10,
            marginBottom: 16,
            display: 'flex',
            gap: 6,
            alignItems: 'center',
            fontSize: 11.5,
          }}
        >
          <span style={{ color: 'var(--text-3)', fontWeight: 600, marginRight: 4 }}>DEMO:</span>
          {(
            [
              { id: 'sin_fotos',   label: 'Sin fotos' },
              { id: 'foto_basica', label: 'Foto básica' },
              { id: 'verificado',  label: 'Verificado' },
            ] as const
          ).map((s) => {
            const on = s.id === status;
            return (
              <button
                key={s.id}
                onClick={() => setVerification(s.id)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  border: 'none',
                  cursor: 'pointer',
                  background: on ? 'var(--itson-blue)' : 'var(--surface)',
                  color: on ? '#fff' : 'var(--text-2)',
                  fontWeight: 700,
                  fontSize: 11,
                  fontFamily: 'inherit',
                }}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        {status === 'sin_fotos' && <VerifEmpty />}
        {status === 'foto_basica' && <VerifPending />}
        {status === 'verificado' && <VerifDone />}
      </Container>
    </>
  );
}

function VerifEmpty() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div
        style={{
          background: 'var(--warning-50)',
          border: '1px solid rgba(184, 119, 13, 0.18)',
          borderRadius: 14,
          padding: 14,
          display: 'flex',
          gap: 12,
        }}
      >
        <Icon name="alertTri" size={22} style={{ color: 'var(--warning)', flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Cuenta sin verificar</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-2)', marginTop: 2, lineHeight: 1.45 }}>
            Mientras no verifiques, <b>no podrás crear reservas</b>. Sube una foto básica para empezar.
          </div>
        </div>
      </div>

      <div>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
          1. Foto básica <span style={{ color: 'var(--danger)' }}>*</span>
        </div>
        <PhotoTile label="Tomar selfie con tu credencial" tone="blue" dashed height={150} icon="camera" />
        <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 6 }}>
          Sostén tu credencial junto al rostro. Buena luz, sin lentes oscuros.
        </div>
      </div>

      <div>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
          2. Credencial oficial{' '}
          <span style={{ color: 'var(--text-3)', fontWeight: 500 }}>· opcional</span>
        </div>
        <PhotoTile label="Subir foto de credencial ITSON" tone="neutral" dashed height={110} icon="upload" />
        <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 6 }}>
          Subir credencial oficial habilita <b>auto-aprobación</b> de reservas.
        </div>
      </div>

      <Card>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <Icon name="shieldCheck" size={20} style={{ color: 'var(--itson-blue)' }} />
          <div style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.5 }}>
            <b style={{ color: 'var(--text)' }}>¿Por qué pedimos fotos?</b> Para reducir
            no-shows y mantener las canchas disponibles para quienes sí van.
          </div>
        </div>
      </Card>

      <Button variant="primary" disabled>
        Enviar para revisión
      </Button>
    </div>
  );
}

function VerifPending() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div
        style={{
          background: 'var(--warning-50)',
          border: '1px solid rgba(184, 119, 13, 0.18)',
          borderRadius: 14,
          padding: 14,
        }}
      >
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Icon name="clock" size={20} style={{ color: 'var(--warning)' }} />
          <div style={{ fontSize: 14, fontWeight: 600 }}>Tu solicitud está en revisión</div>
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--text-2)', marginTop: 6, lineHeight: 1.5 }}>
          Tiempo estimado: <b>menos de 2h</b>. Mientras tanto, tus reservas quedarán <b>en revisión</b> también.
        </div>
      </div>

      <Card>
        <div style={{ display: 'flex', gap: 12 }}>
          <PhotoTile label="" tone="blue" dashed={false} height={84} style={{ width: 84, flexShrink: 0 }} icon="user" />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Foto básica</div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>Subida hace 23 min</div>
            </div>
            <StatusPill status="foto_basica" size="sm" />
          </div>
        </div>
      </Card>

      <div
        style={{
          fontSize: 11.5,
          fontWeight: 600,
          color: 'var(--text-3)',
          textTransform: 'uppercase',
          letterSpacing: 0.7,
          padding: '8px 0 4px',
        }}
      >
        Cronología
      </div>
      <Card padded={false}>
        {[
          { dot: 'var(--itson-blue)', t: 'Solicitud enviada', s: 'Hoy · 14:32', active: false, last: false },
          { dot: 'var(--warning)',    t: 'En revisión por staff', s: 'Esperando decisión', active: true, last: false },
          { dot: 'var(--text-3)',     t: 'Verificación completa', s: 'Pendiente', active: false, last: true },
        ].map((x, i, a) => (
          <div
            key={i}
            style={{
              display: 'flex',
              gap: 12,
              padding: '14px 16px',
              borderBottom: i < a.length - 1 ? '1px solid var(--border)' : 'none',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  background: x.dot,
                  boxShadow: x.active ? `0 0 0 4px ${x.dot}33` : 'none',
                }}
              />
              {!x.last && <div style={{ width: 1.5, flex: 1, background: 'var(--border)' }} />}
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: i === 2 && !x.active ? 'var(--text-3)' : 'var(--text)',
                }}
              >
                {x.t}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>{x.s}</div>
            </div>
          </div>
        ))}
      </Card>

      <Button variant="ghost" size="md" icon={<Icon name="plus" size={16} />}>
        Subir credencial oficial (opcional)
      </Button>
    </div>
  );
}

function VerifDone() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        style={{
          background: 'var(--itson-blue)',
          color: '#fff',
          borderRadius: 20,
          padding: '24px 20px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -40,
            top: -40,
            width: 140,
            height: 140,
            borderRadius: '50%',
            background: 'var(--potros-yellow)',
            opacity: 0.18,
          }}
        />
        <div style={{ position: 'relative', display: 'flex', gap: 14, alignItems: 'center' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: 'var(--potros-yellow)',
              color: 'var(--itson-blue-900)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'inset 0 0 0 2px rgba(255, 255, 255, 0.4)',
              flexShrink: 0,
            }}
          >
            <Icon name="shieldCheck" size={30} stroke={2} />
          </div>
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 1.2,
                opacity: 0.7,
                textTransform: 'uppercase',
              }}
            >
              Cuenta verificada
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.4, marginTop: 2 }}>
              Reservas automáticas
            </div>
            <div style={{ fontSize: 12.5, opacity: 0.85, marginTop: 2 }}>
              Tus solicitudes se aprueban al instante.
            </div>
          </div>
        </div>
      </div>

      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Verificado el</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>12 mar 2026 · 09:14</div>
          </div>
          <StatusPill status="verificado" />
        </div>
        <div style={{ height: 1, background: 'var(--border)', margin: '14px -16px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Aprobado por</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>Mtro. R. Hernández</div>
          </div>
          <Icon name="user" size={20} style={{ color: 'var(--text-3)' }} />
        </div>
      </Card>

      <Card>
        <div style={{ fontSize: 13, fontWeight: 700 }}>Tus estadísticas</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 12 }}>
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
    </div>
  );
}
