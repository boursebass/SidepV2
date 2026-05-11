'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Icon } from '@/components/icons';
import { Stepper } from '@/components/reservar/stepper';
import { CAMPUSES, type CampusInfo } from '@/lib/data';
import { useStore } from '@/lib/store';

export default function ReservarCampusPage() {
  const router = useRouter();
  const { updateDraft } = useStore();

  const choose = (c: CampusInfo) => {
    updateDraft({ campus: c.id, sport: null, facility: null, slot: null });
    router.push('/reservar/sport');
  };

  return (
    <>
      <PageHeader title="Nueva reserva" subtitle="Paso 1 de 4 · Elige el campus" breadcrumb="Reservar" />
      <Container style={{ paddingTop: 24, paddingBottom: 80 }}>
        <Stepper step={1} />
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.4, lineHeight: 1.15 }}>
            ¿Dónde quieres jugar?
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--text-2)', marginTop: 4 }}>
            Elige el campus.
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 14 }} className="campus-grid">
          <style>{`
            @media (min-width: 960px) {
              .campus-grid { grid-template-columns: 1fr 1fr !important; }
            }
          `}</style>
          {CAMPUSES.map((c) => (
            <button
              key={c.id}
              onClick={() => choose(c)}
              style={{
                position: 'relative',
                borderRadius: 18,
                overflow: 'hidden',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-2)',
                background: 'var(--surface)',
                padding: 0,
                cursor: 'pointer',
                fontFamily: 'inherit',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  height: 170,
                  background: c.hue,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {c.image && (
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="(min-width: 960px) 540px, 100vw"
                    style={{ objectFit: 'cover' }}
                    priority
                  />
                )}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(0,25,66,0) 0%, rgba(0,25,66,0.15) 50%, rgba(0,25,66,0.85) 100%)',
                  }}
                />
                {c.badge && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: '4px 8px',
                      background: 'var(--potros-yellow)',
                      color: 'var(--itson-blue-900)',
                      borderRadius: 999,
                      letterSpacing: 0.4,
                      textTransform: 'uppercase',
                      boxShadow: 'var(--shadow-2)',
                    }}
                  >
                    {c.badge}
                  </div>
                )}
                <div style={{ position: 'absolute', left: 16, bottom: 12, color: '#fff' }}>
                  <div
                    style={{
                      fontSize: 11.5,
                      opacity: 0.95,
                      fontWeight: 700,
                      letterSpacing: 0.6,
                      textTransform: 'uppercase',
                      textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                    }}
                  >
                    ITSON · Navojoa
                  </div>
                </div>
              </div>
              <div style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: -0.3 }}>{c.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-2)', marginTop: 2 }}>
                    <Icon name="mapPin" size={12} style={{ display: 'inline-block', verticalAlign: -2, marginRight: 4 }} />
                    {c.sub} · <span style={{ color: 'var(--text)' }}>{c.count} instalaciones</span>
                  </div>
                </div>
                <Icon name="chevronRight" size={20} style={{ color: 'var(--text-3)' }} />
              </div>
            </button>
          ))}
        </div>
      </Container>
    </>
  );
}
