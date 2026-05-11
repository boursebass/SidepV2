'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Icon } from '@/components/icons';
import { PhotoTile } from '@/components/ui/photo-tile';
import { REVIEW_QUEUE, type ReviewItem } from '@/lib/data';

function timeAgo(minutes: number): string {
  if (minutes < 60) return `hace ${minutes} min`;
  return `hace ${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

export default function AdminRevisionesPage() {
  const [queue, setQueue] = useState<ReviewItem[]>(REVIEW_QUEUE);
  const [activeIdx, setActiveIdx] = useState(0);

  const decide = (decision: 'approve' | 'reject') => {
    if (queue.length === 0) return;
    setQueue((q) => q.filter((_, i) => i !== activeIdx));
    setActiveIdx((i) => Math.min(i, queue.length - 2));
    console.info(`[mock] ${decision} review ${queue[activeIdx]?.id}`);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = e.key.toLowerCase();
      if (k === 'a') { e.preventDefault(); decide('approve'); }
      else if (k === 'r') { e.preventDefault(); decide('reject'); }
      else if (k === 'j' || k === 'arrowdown') { e.preventDefault(); setActiveIdx((i) => Math.min(i + 1, queue.length - 1)); }
      else if (k === 'k' || k === 'arrowup')   { e.preventDefault(); setActiveIdx((i) => Math.max(i - 1, 0)); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queue, activeIdx]);

  return (
    <>
      <PageHeader
        title="Revisiones"
        subtitle={`${queue.length} pendientes`}
        breadcrumb="Admin"
      />
      <Container style={{ paddingTop: 16, paddingBottom: 32 }}>
        {queue.length === 0 ? (
          <div
            style={{
              padding: 48,
              textAlign: 'center',
              background: 'var(--surface)',
              borderRadius: 16,
              border: '1px solid var(--border)',
            }}
          >
            <Icon name="check" size={40} style={{ color: 'var(--success)' }} />
            <div style={{ fontSize: 17, fontWeight: 700, marginTop: 12 }}>Cola limpia</div>
            <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 6 }}>
              No hay verificaciones pendientes. Buen trabajo.
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {queue.map((u, i) => {
              const active = i === activeIdx;
              return (
                <Link
                  key={u.id}
                  href={`/admin/revisiones/${u.id}`}
                  onMouseEnter={() => setActiveIdx(i)}
                  style={{
                    background: 'var(--surface)',
                    border: `1.5px solid ${active ? 'var(--itson-blue)' : 'var(--border)'}`,
                    borderRadius: 14,
                    padding: 12,
                    boxShadow: active ? 'var(--shadow-2)' : 'var(--shadow-1)',
                    position: 'relative',
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'block',
                  }}
                >
                  {active && (
                    <div
                      style={{
                        position: 'absolute',
                        top: -10,
                        right: 12,
                        fontSize: 10,
                        fontWeight: 700,
                        padding: '4px 10px',
                        background: 'var(--itson-blue)',
                        color: 'var(--potros-yellow)',
                        borderRadius: 999,
                        letterSpacing: 0.5,
                        textTransform: 'uppercase',
                        boxShadow: 'var(--shadow-2)',
                      }}
                    >
                      Activo · J/K
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <PhotoTile label="" tone="blue" height={56} style={{ width: 56, flexShrink: 0 }} icon="user" />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: -0.2, lineHeight: 1.2 }}>
                        {u.name}
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 4 }}>
                        <span className="sd-mono" style={{ fontSize: 11.5, color: 'var(--text-3)' }}>
                          {u.studentId}
                        </span>
                        <span
                          style={{
                            fontSize: 11.5,
                            color: u.minutesAgo < 30 ? 'var(--danger)' : 'var(--text-3)',
                            fontWeight: u.minutesAgo < 30 ? 600 : 400,
                          }}
                        >
                          · {timeAgo(u.minutesAgo)}
                        </span>
                      </div>
                    </div>
                    {active ? (
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          onClick={(e) => { e.preventDefault(); decide('approve'); }}
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: 10,
                            border: 'none',
                            cursor: 'pointer',
                            background: 'var(--success-50)',
                            color: 'var(--success)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: 'inset 0 0 0 1.5px rgba(14, 140, 74, 0.25)',
                          }}
                        >
                          <Icon name="check" size={20} stroke={2.4} />
                        </button>
                        <button
                          onClick={(e) => { e.preventDefault(); decide('reject'); }}
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: 10,
                            border: 'none',
                            cursor: 'pointer',
                            background: 'var(--danger-50)',
                            color: 'var(--danger)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: 'inset 0 0 0 1.5px rgba(194, 54, 43, 0.25)',
                          }}
                        >
                          <Icon name="close" size={20} stroke={2.4} />
                        </button>
                      </div>
                    ) : (
                      <Icon name="chevronRight" size={18} style={{ color: 'var(--text-3)' }} />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </Container>

      {queue.length > 0 && (
        <div
          style={{
            background: 'var(--itson-blue-900)',
            color: 'rgba(255, 255, 255, 0.85)',
            padding: '10px 14px 14px',
            display: 'flex',
            gap: 14,
            alignItems: 'center',
            fontSize: 11.5,
            position: 'sticky',
            bottom: 0,
            zIndex: 10,
          }}
        >
          <Container style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <Icon name="keyboard" size={14} />
            {[
              { k: 'A', l: 'Aprobar' },
              { k: 'R', l: 'Rechazar' },
              { k: 'J/K', l: 'Navegar' },
              { k: '↑↓', l: 'Mover' },
            ].map((s) => (
              <div key={s.k} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span
                  className="sd-mono"
                  style={{
                    padding: '2px 6px',
                    borderRadius: 5,
                    background: 'rgba(255, 255, 255, 0.13)',
                    fontSize: 10.5,
                    fontWeight: 700,
                    color: 'var(--potros-yellow)',
                  }}
                >
                  {s.k}
                </span>
                <span style={{ opacity: 0.85 }}>{s.l}</span>
              </div>
            ))}
          </Container>
        </div>
      )}
    </>
  );
}
