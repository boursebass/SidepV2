'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Icon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Stepper } from '@/components/reservar/stepper';
import { CAMPUSES, sportsForCampus } from '@/lib/data';
import { useStore } from '@/lib/store';

export default function ReservarSportPage() {
  const router = useRouter();
  const { state, updateDraft } = useStore();
  const campus = state.draft.campus;

  useEffect(() => {
    if (!campus) router.replace('/reservar');
  }, [campus, router]);

  if (!campus) return null;

  const campusInfo = CAMPUSES.find((c) => c.id === campus);
  const sports = sportsForCampus(campus);
  const selected = state.draft.sport;

  return (
    <>
      <PageHeader title="Nueva reserva" subtitle="Paso 2 de 4 · Elige el deporte" breadcrumb="Reservar" />
      <Container style={{ paddingTop: 24, paddingBottom: 120 }}>
        <Stepper step={2} />
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.4, lineHeight: 1.15 }}>
            ¿Qué deporte?
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--text-2)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
            <Icon name="mapPin" size={12} style={{ color: 'var(--text-3)' }} />
            {campusInfo?.name ?? campus}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }} className="sports-grid">
          <style>{`
            @media (min-width: 960px) {
              .sports-grid { grid-template-columns: repeat(4, 1fr) !important; }
            }
          `}</style>
          {sports.map((s) => {
            const sel = selected === s.id;
            const disabled = s.n === 0;
            return (
              <button
                key={s.id}
                disabled={disabled}
                onClick={() => updateDraft({ sport: s.id, facility: null, slot: null })}
                style={{
                  background: sel ? 'var(--itson-blue)' : 'var(--surface)',
                  color: sel ? '#fff' : 'var(--text)',
                  border: `1px solid ${sel ? 'var(--itson-blue)' : 'var(--border)'}`,
                  borderRadius: 14,
                  padding: '16px 14px',
                  position: 'relative',
                  boxShadow: sel ? 'var(--shadow-2)' : 'var(--shadow-1)',
                  minHeight: 96,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  opacity: disabled ? 0.5 : 1,
                  fontFamily: 'inherit',
                  textAlign: 'left',
                }}
              >
                <div style={{ color: sel ? 'var(--potros-yellow)' : 'var(--itson-blue)' }}>
                  <Icon name={s.icon} size={28} stroke={1.7} />
                </div>
                <div>
                  <div style={{ fontSize: 14.5, fontWeight: 700, letterSpacing: -0.2 }}>{s.name}</div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: sel ? 'rgba(255, 255, 255, 0.7)' : 'var(--text-3)',
                      marginTop: 2,
                    }}
                  >
                    {s.n} {s.n === 1 ? 'cancha' : 'canchas'}
                  </div>
                </div>
                {sel && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                      width: 22,
                      height: 22,
                      borderRadius: 999,
                      background: 'var(--potros-yellow)',
                      color: 'var(--itson-blue-900)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon name="check" size={14} stroke={2.4} />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </Container>

      <div
        style={{
          position: 'sticky',
          bottom: 0,
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          padding: '12px 16px 20px',
          boxShadow: '0 -8px 24px rgba(10, 14, 26, 0.05)',
          zIndex: 5,
        }}
      >
        <Container>
          <Button
            variant="primary"
            disabled={!selected}
            icon={<Icon name="arrowRight" size={18} />}
            onClick={() => router.push('/reservar/facility')}
          >
            {selected
              ? `Continuar con ${sports.find((s) => s.id === selected)?.name}`
              : 'Selecciona un deporte'}
          </Button>
        </Container>
      </div>
    </>
  );
}
