'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Icon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Stepper } from '@/components/reservar/stepper';
import { CAMPUSES, SPORTS, facilitiesFor } from '@/lib/data';
import { useStore } from '@/lib/store';

export default function ReservarFacilityPage() {
  const router = useRouter();
  const { state, updateDraft } = useStore();
  const { campus, sport, facility } = state.draft;

  useEffect(() => {
    if (!campus) router.replace('/reservar');
    else if (!sport) router.replace('/reservar/sport');
  }, [campus, sport, router]);

  if (!campus || !sport) return null;

  const campusInfo = CAMPUSES.find((c) => c.id === campus);
  const sportInfo = SPORTS.find((s) => s.id === sport);
  const facilities = facilitiesFor(campus, sport);

  return (
    <>
      <PageHeader title="Nueva reserva" subtitle="Paso 3 de 4 · Elige la instalación" breadcrumb="Reservar" />
      <Container style={{ paddingTop: 24, paddingBottom: 120 }}>
        <Stepper step={3} />
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.4, lineHeight: 1.15 }}>
            Elige la instalación
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--text-2)', marginTop: 4 }}>
            {sportInfo?.name} · {campusInfo?.name}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {facilities.length === 0 && (
            <div style={{ fontSize: 14, color: 'var(--text-3)' }}>
              No hay instalaciones de {sportInfo?.name} en {campusInfo?.name}.
            </div>
          )}
          {facilities.map((f) => {
            const sel = facility === f.id;
            const disabled = !f.bookable;
            return (
              <button
                key={f.id}
                disabled={disabled}
                onClick={() => !disabled && updateDraft({ facility: f.id, slot: null })}
                style={{
                  background: 'var(--surface)',
                  border: `1.5px solid ${sel ? 'var(--itson-blue)' : 'var(--border)'}`,
                  borderRadius: 16,
                  padding: 0,
                  boxShadow: sel ? 'var(--shadow-2)' : 'var(--shadow-1)',
                  position: 'relative',
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  fontFamily: 'inherit',
                  textAlign: 'left',
                  opacity: disabled ? 0.75 : 1,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: 160,
                    background: f.surfaceColor,
                    overflow: 'hidden',
                  }}
                >
                  {f.image && (
                    <Image
                      src={f.image}
                      alt={f.name}
                      fill
                      sizes="(min-width: 960px) 540px, 100vw"
                      style={{ objectFit: 'cover' }}
                    />
                  )}
                  {/* Overlay gradient para legibilidad */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(0,25,66,0) 0%, rgba(0,25,66,0.15) 55%, rgba(0,25,66,0.85) 100%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: 14,
                      right: 14,
                      bottom: 12,
                      color: '#fff',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 17,
                        fontWeight: 700,
                        letterSpacing: -0.3,
                        textShadow: '0 1px 4px rgba(0,0,0,0.55)',
                      }}
                    >
                      {f.name}
                    </div>
                    <div
                      style={{
                        fontSize: 11.5,
                        opacity: 0.92,
                        marginTop: 2,
                        textShadow: '0 1px 3px rgba(0,0,0,0.6)',
                      }}
                    >
                      {f.surface}
                    </div>
                  </div>
                  {sel && !disabled && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        background: 'var(--potros-yellow)',
                        color: 'var(--itson-blue-900)',
                        fontSize: 10.5,
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: 999,
                        letterSpacing: 0.4,
                        textTransform: 'uppercase',
                        boxShadow: 'var(--shadow-2)',
                      }}
                    >
                      Seleccionada
                    </div>
                  )}
                  {disabled && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        background: 'var(--warning)',
                        color: '#fff',
                        fontSize: 10.5,
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: 999,
                        letterSpacing: 0.4,
                        textTransform: 'uppercase',
                        boxShadow: 'var(--shadow-2)',
                      }}
                    >
                      Solo presencial
                    </div>
                  )}
                </div>
                <div style={{ padding: '12px 14px 14px' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-3)' }}>
                    {f.slotMinutes} min · {f.opensAt} – {f.closesAt} · cap. {f.capacity}
                  </div>
                  {disabled ? (
                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--text-2)',
                        marginTop: 6,
                        lineHeight: 1.4,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <Icon name="alertTri" size={12} style={{ color: 'var(--warning)', flexShrink: 0 }} />
                      {f.accessInfo ?? 'No reservable'}
                    </div>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        marginTop: 6,
                      }}
                    >
                      <div style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--success)' }} />
                      <span style={{ fontSize: 12, color: 'var(--success)', fontWeight: 600 }}>
                        {f.slotsToday} horarios disponibles hoy
                      </span>
                    </div>
                  )}
                </div>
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
            disabled={!facility}
            icon={<Icon name="arrowRight" size={18} />}
            onClick={() => router.push('/reservar/slot')}
          >
            Elegir horario
          </Button>
        </Container>
      </div>
    </>
  );
}
