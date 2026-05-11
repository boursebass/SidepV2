'use client';

import { useParams, useRouter } from 'next/navigation';
import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Card } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { StatusPill } from '@/components/ui/status-pill';
import { PhotoTile } from '@/components/ui/photo-tile';
import { Icon } from '@/components/icons';
import { findReview, REVIEW_QUEUE } from '@/lib/data';

export default function AdminReviewDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const review = params?.id ? findReview(params.id) : undefined;
  const idx = review ? REVIEW_QUEUE.findIndex((r) => r.id === review.id) : -1;

  if (!review) {
    return (
      <>
        <PageHeader title="Revisión no encontrada" breadcrumb="Admin" />
        <Container style={{ paddingTop: 24, paddingBottom: 24 }}>
          <Card>
            <div style={{ fontSize: 14, color: 'var(--text-2)' }}>
              No encontramos esta revisión. Quizá ya fue procesada.
            </div>
          </Card>
        </Container>
      </>
    );
  }

  const decide = (decision: 'approve' | 'reject') => {
    console.info(`[mock] ${decision} review ${review.id}`);
    router.push('/admin/revisiones');
  };

  return (
    <>
      <PageHeader
        title={`Revisión ${idx + 1} / ${REVIEW_QUEUE.length}`}
        subtitle={review.name}
        breadcrumb="Admin · Revisiones"
      />
      <Container style={{ paddingTop: 16, paddingBottom: 120 }}>
        <div
          className="review-grid"
          style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 14 }}
        >
          <style>{`
            @media (min-width: 960px) {
              .review-grid { grid-template-columns: 1.4fr 1fr !important; gap: 24px !important; }
            }
          `}</style>

          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 8 }}>
            <PhotoTile label="Foto básica" tone="blue" height={280} icon="camera" badge="Selfie" />
            <PhotoTile label="Credencial" tone="yellow" height={280} icon="badge" badge="Oficial" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{review.name}</div>
                  <div className="sd-mono" style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>
                    {review.email}
                  </div>
                </div>
                <StatusPill status="foto_basica" size="sm" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 12 }}>
                {[
                  { l: 'Reservas previas',  n: String(review.prevBookings) },
                  { l: 'No-shows previos',  n: String(review.prevNoShows) },
                  { l: 'Solicitud',         n: review.minutesAgo < 60 ? `${review.minutesAgo}m` : `${Math.floor(review.minutesAgo / 60)}h` },
                ].map((s) => (
                  <div
                    key={s.l}
                    style={{
                      background: 'var(--surface-sunk)',
                      borderRadius: 10,
                      padding: '10px 8px',
                      textAlign: 'center',
                    }}
                  >
                    <div className="sd-mono" style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.3 }}>
                      {s.n}
                    </div>
                    <div style={{ fontSize: 10.5, color: 'var(--text-3)', marginTop: 2 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Field label="Notas internas (opcional)">
              <Input placeholder="Visible solo para admins…" />
            </Field>
          </div>
        </div>
      </Container>

      <div
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          padding: '12px 16px 18px',
          position: 'sticky',
          bottom: 0,
          zIndex: 10,
        }}
      >
        <Container style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={() => decide('approve')}
            style={{
              flex: 2,
              height: 56,
              borderRadius: 14,
              border: 'none',
              cursor: 'pointer',
              background: 'var(--success)',
              color: '#fff',
              fontSize: 16,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              boxShadow: 'var(--shadow-2)',
              fontFamily: 'inherit',
            }}
          >
            <Icon name="check" size={22} stroke={2.6} />
            Aprobar
            <span
              className="sd-mono"
              style={{
                padding: '2px 7px',
                borderRadius: 6,
                background: 'rgba(255, 255, 255, 0.2)',
                fontSize: 11.5,
                fontWeight: 700,
              }}
            >
              A
            </span>
          </button>
          <button
            onClick={() => decide('reject')}
            style={{
              flex: 1,
              height: 56,
              borderRadius: 14,
              border: 'none',
              cursor: 'pointer',
              background: 'var(--surface)',
              color: 'var(--danger)',
              fontSize: 14,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              boxShadow: 'inset 0 0 0 1.5px rgba(194, 54, 43, 0.4)',
              fontFamily: 'inherit',
            }}
          >
            <Icon name="close" size={20} stroke={2.4} />
            Rechazar
            <span
              className="sd-mono"
              style={{
                padding: '2px 6px',
                borderRadius: 5,
                background: 'var(--danger-50)',
                fontSize: 10.5,
                fontWeight: 700,
              }}
            >
              R
            </span>
          </button>
        </Container>
      </div>
    </>
  );
}
