'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusPill } from '@/components/ui/status-pill';
import { QR } from '@/components/ui/qr';
import { Icon } from '@/components/icons';
import {
  CAMPUSES,
  SPORTS,
  findBooking,
  findFacility,
  formatDateLong,
  formatTimeRange,
} from '@/lib/data';

export default function ReservaDetallePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [showQrFull, setShowQrFull] = useState(false);

  const booking = params?.id ? findBooking(params.id) : undefined;

  if (!booking) {
    return (
      <>
        <PageHeader title="Reserva no encontrada" breadcrumb="Mis reservas" />
        <Container style={{ paddingTop: 24, paddingBottom: 24 }}>
          <Card>
            <div style={{ fontSize: 14, color: 'var(--text-2)' }}>
              No encontramos esta reserva. Quizá fue eliminada.
            </div>
            <div style={{ marginTop: 12 }}>
              <Button variant="secondary" size="md" full={false} onClick={() => router.push('/reservas')}>
                Volver a mis reservas
              </Button>
            </div>
          </Card>
        </Container>
      </>
    );
  }

  const facility = findFacility(booking.facilityId);
  const campus = CAMPUSES.find((c) => c.id === booking.campus);
  const sport = SPORTS.find((s) => s.id === booking.sport);
  const isFuture = new Date(booking.startsAt) > new Date();
  const showQr = booking.status === 'approved' || booking.status === 'auto_approved';
  const canCancel = isFuture && (booking.status === 'pending_review' || booking.status === 'approved' || booking.status === 'auto_approved');

  return (
    <>
      <PageHeader title="Reserva" subtitle={booking.facilityName} breadcrumb="Mis reservas" />
      <Container style={{ paddingTop: 16, paddingBottom: 32 }}>
        <div
          style={{
            display: 'grid',
            gap: 16,
            gridTemplateColumns: '1fr',
          }}
          className="reserva-grid"
        >
          <style>{`
            @media (min-width: 960px) {
              .reserva-grid { grid-template-columns: minmax(0, 1fr) 360px !important; gap: 24px !important; }
            }
          `}</style>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: -0.3 }}>
                    {booking.facilityName}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>
                    {sport?.name} · {campus?.name}
                  </div>
                </div>
                <StatusPill status={booking.status} />
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr',
                  gap: '12px 14px',
                  marginTop: 16,
                  fontSize: 13.5,
                }}
              >
                <div style={{ color: 'var(--text-3)' }}><Icon name="calendar" size={16} /></div>
                <div>{formatDateLong(booking.startsAt)}</div>
                <div style={{ color: 'var(--text-3)' }}><Icon name="clock" size={16} /></div>
                <div className="sd-mono">
                  {formatTimeRange(booking.startsAt, booking.endsAt)} ({facility?.slotMinutes ?? 60} min)
                </div>
                <div style={{ color: 'var(--text-3)' }}><Icon name="mapPin" size={16} /></div>
                <div>
                  {campus?.name} · {sport?.name}
                  {facility?.surface && ` (${facility.surface.toLowerCase()})`}
                </div>
                <div style={{ color: 'var(--text-3)' }}><Icon name="users" size={16} /></div>
                <div>Hasta {facility?.capacity ?? 4} personas</div>
              </div>
            </Card>

            {booking.status === 'pending_review' && (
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
                <Icon name="clock" size={22} style={{ color: 'var(--warning)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>Esperando aprobación</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-2)', marginTop: 4, lineHeight: 1.5 }}>
                    Te avisaremos por correo cuando un admin apruebe la solicitud. Tu QR aparece automáticamente.
                  </div>
                </div>
              </div>
            )}

            {showQr && (
              <div
                style={{
                  background: 'var(--potros-yellow-50)',
                  border: '1px solid rgba(229, 187, 0, 0.35)',
                  borderRadius: 14,
                  padding: '12px 14px',
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: 'var(--potros-yellow)',
                    color: 'var(--itson-blue-900)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon name="bell" size={18} stroke={2} />
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-2)', lineHeight: 1.5 }}>
                  <b style={{ color: 'var(--text)' }}>Recordatorio activo</b> · Te avisamos por correo 30 min antes del horario.
                </div>
              </div>
            )}

            {canCancel && (
              <Button variant="danger" size="md" icon={<Icon name="ban" size={16} />}>
                Cancelar reserva
              </Button>
            )}
          </div>

          <div>
            {showQr ? (
              <Card style={{ textAlign: 'center', padding: 20 }}>
                <button
                  onClick={() => setShowQrFull(true)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                  aria-label="Ver QR a pantalla completa"
                >
                  <QR seed={booking.qrToken} size={250} />
                </button>
                <div
                  className="sd-mono"
                  style={{
                    fontSize: 12,
                    color: 'var(--text-3)',
                    letterSpacing: 1.4,
                    fontWeight: 600,
                    marginTop: 12,
                  }}
                >
                  {booking.qrToken}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 6 }}>
                  Muestra este código al staff en la entrada.
                </div>
              </Card>
            ) : booking.status === 'pending_review' ? (
              <Card style={{ textAlign: 'center', padding: 32 }}>
                <Icon name="clock" size={32} style={{ color: 'var(--warning)' }} />
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 8 }}>QR pendiente</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>
                  Aparecerá aquí al aprobarse.
                </div>
              </Card>
            ) : (
              <Card style={{ textAlign: 'center', padding: 32 }}>
                <Icon name="ban" size={32} style={{ color: 'var(--text-3)' }} />
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 8 }}>Sin QR activo</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 4 }}>
                  Esta reserva ya no es válida.
                </div>
              </Card>
            )}
          </div>
        </div>
      </Container>

      {showQrFull && showQr && (
        <div
          onClick={() => setShowQrFull(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10, 14, 26, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            padding: 24,
            cursor: 'pointer',
          }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ textAlign: 'center' }}>
            <QR seed={booking.qrToken} size={320} />
            <div
              className="sd-mono"
              style={{
                fontSize: 13,
                color: '#fff',
                letterSpacing: 1.5,
                fontWeight: 600,
                marginTop: 16,
              }}
            >
              {booking.qrToken}
            </div>
            <Button
              variant="accent"
              size="md"
              full={false}
              onClick={() => setShowQrFull(false)}
              style={{ marginTop: 16 }}
            >
              Cerrar
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
