'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Icon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { StatusPill } from '@/components/ui/status-pill';
import { Stepper } from '@/components/reservar/stepper';
import { dateStrip, findFacility, slotsFor, type SlotState } from '@/lib/data';
import { useStore } from '@/lib/store';

const STATE_TOKENS: Record<SlotState, { bg: string; fg: string; bd: string; tag: string }> = {
  free:  { bg: 'var(--surface)',      fg: 'var(--text)',     bd: 'var(--border-strong)',   tag: 'Libre' },
  taken: { bg: 'var(--surface-sunk)', fg: 'var(--text-3)',   bd: 'var(--border)',          tag: 'Ocupado' },
  sel:   { bg: 'var(--itson-blue)',   fg: '#fff',            bd: 'var(--itson-blue)',      tag: 'Tu pick' },
  mine:  { bg: 'var(--success-50)',   fg: 'var(--success)',  bd: 'rgba(14,140,74,0.4)',    tag: 'Tuyo' },
  past:  { bg: 'transparent',         fg: 'var(--text-3)',   bd: 'var(--border)',          tag: 'Pasado' },
};

export default function ReservarSlotPage() {
  const router = useRouter();
  const { state, updateDraft, setVerification: _ } = useStore();
  const { facility } = state.draft;

  useEffect(() => {
    if (!state.draft.campus) router.replace('/reservar');
    else if (!state.draft.sport) router.replace('/reservar/sport');
    else if (!facility) router.replace('/reservar/facility');
  }, [state.draft.campus, state.draft.sport, facility, router]);

  const dates = dateStrip();
  const [selectedDate, setSelectedDate] = useState<string>(dates[0]?.iso ?? '');
  const facInfo = facility ? findFacility(facility) : undefined;
  const baseSlots = facility ? slotsFor(facility, selectedDate) : [];
  const pickedTime = state.draft.slot;

  if (!facInfo) return null;

  const slots = baseSlots.map((s) => {
    if (s.time === pickedTime && s.state === 'free') return { ...s, state: 'sel' as const };
    return s;
  });

  const verification = state.user.verification;
  const expectedStatus =
    verification === 'verificado'
      ? 'auto_approved'
      : verification === 'foto_basica'
        ? 'pending_review'
        : 'pending_review';

  const confirm = () => {
    if (!pickedTime) return;
    router.push('/reservar/confirmada');
  };

  return (
    <>
      <PageHeader title={facInfo.name} subtitle="Paso 4 de 4 · Elige el horario" breadcrumb="Reservar" />
      <Container style={{ paddingTop: 16, paddingBottom: 160 }}>
        <Stepper step={4} />

        <div
          className="sw-noscroll"
          style={{
            display: 'flex',
            gap: 8,
            padding: '8px 0 16px',
            overflowX: 'auto',
          }}
        >
          {dates.map((d) => {
            const sel = d.iso === selectedDate;
            return (
              <button
                key={d.iso}
                onClick={() => {
                  setSelectedDate(d.iso);
                  updateDraft({ slot: null });
                }}
                style={{
                  flexShrink: 0,
                  width: 64,
                  padding: '10px 0',
                  borderRadius: 12,
                  background: sel ? 'var(--itson-blue)' : 'transparent',
                  color: sel ? '#fff' : 'var(--text)',
                  textAlign: 'center',
                  position: 'relative',
                  border: sel ? 'none' : '1px solid var(--border)',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 600,
                    opacity: 0.75,
                    letterSpacing: 0.4,
                    textTransform: 'uppercase',
                  }}
                >
                  {d.label}
                </div>
                <div className="sd-mono" style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.4 }}>
                  {d.day}
                </div>
                {sel && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 4,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 4,
                      height: 4,
                      borderRadius: 999,
                      background: 'var(--potros-yellow)',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div
          style={{
            fontSize: 11.5,
            fontWeight: 600,
            color: 'var(--text-3)',
            textTransform: 'uppercase',
            letterSpacing: 0.7,
            marginBottom: 10,
          }}
        >
          Horarios · {facInfo.slotMinutes} min
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 8,
          }}
          className="slot-grid"
        >
          <style>{`
            @media (min-width: 720px) {
              .slot-grid { grid-template-columns: repeat(5, 1fr) !important; }
            }
            @media (min-width: 960px) {
              .slot-grid { grid-template-columns: repeat(6, 1fr) !important; }
            }
          `}</style>
          {slots.map((s) => {
            const t = STATE_TOKENS[s.state];
            const interactive = s.state === 'free' || s.state === 'sel';
            return (
              <button
                key={s.time}
                disabled={!interactive}
                onClick={() => interactive && updateDraft({ slot: s.time })}
                style={{
                  height: 60,
                  borderRadius: 12,
                  background: t.bg,
                  color: t.fg,
                  border: `1px solid ${t.bd}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  opacity: s.state === 'past' ? 0.5 : 1,
                  textDecoration: s.state === 'taken' ? 'line-through' : 'none',
                  fontFamily: 'var(--font-mono)',
                  cursor: interactive ? 'pointer' : 'not-allowed',
                }}
              >
                <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.3 }}>{s.time}</div>
                <div
                  style={{
                    fontSize: 9.5,
                    fontWeight: 600,
                    opacity: 0.85,
                    letterSpacing: 0.3,
                    textTransform: 'uppercase',
                  }}
                >
                  {t.tag}
                </div>
                {s.state === 'sel' && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -5,
                      right: -5,
                      width: 16,
                      height: 16,
                      borderRadius: 999,
                      background: 'var(--potros-yellow)',
                      color: 'var(--itson-blue-900)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 0 0 2px var(--surface)',
                    }}
                  >
                    <Icon name="check" size={11} stroke={3} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: 16, padding: '14px 4px 0', flexWrap: 'wrap' }}>
          {[
            { c: 'var(--itson-blue)', l: 'Tu selección' },
            { c: 'var(--text-3)',     l: 'Ocupado' },
            { c: 'var(--success)',    l: 'Reserva tuya' },
          ].map((l, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: l.c }} />
              <div style={{ fontSize: 11.5, color: 'var(--text-2)' }}>{l.l}</div>
            </div>
          ))}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 11,
                  color: 'var(--text-3)',
                  textTransform: 'uppercase',
                  letterSpacing: 0.6,
                  fontWeight: 600,
                }}
              >
                Tu selección
              </div>
              <div className="sd-mono" style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>
                {pickedTime ? `${pickedTime} · ${facInfo.slotMinutes} min` : 'Sin horario seleccionado'}
              </div>
            </div>
            {pickedTime && <StatusPill status={expectedStatus} size="sm" />}
          </div>
          <Button
            variant="accent"
            disabled={!pickedTime}
            icon={<Icon name="check" size={18} stroke={2.4} />}
            onClick={confirm}
          >
            Confirmar reserva
          </Button>
        </Container>
      </div>
    </>
  );
}
