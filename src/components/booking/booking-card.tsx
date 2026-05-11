import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { StatusPill } from '@/components/ui/status-pill';
import { Icon } from '@/components/icons';
import { CAMPUSES, formatDateShort, formatTimeRange, type BookingMock } from '@/lib/data';

export function BookingCard({ booking }: { booking: BookingMock }) {
  const date = formatDateShort(booking.startsAt);
  const time = formatTimeRange(booking.startsAt, booking.endsAt);
  const campusName = CAMPUSES.find((c) => c.id === booking.campus)?.name ?? booking.campus;

  return (
    <Link
      href={`/reservas/${booking.id}`}
      style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
    >
      <Card padded={false} interactive style={{ overflow: 'hidden' }}>
        <div style={{ display: 'flex' }}>
          <div
            style={{
              width: 84,
              padding: '14px 0',
              textAlign: 'center',
              background: 'var(--itson-blue)',
              color: '#fff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: 0.6,
                opacity: 0.75,
                textTransform: 'uppercase',
              }}
            >
              {date.day}
            </div>
            <div className="sd-mono" style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5, marginTop: 2 }}>
              {date.date}
            </div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                opacity: 0.7,
                marginTop: 0,
                textTransform: 'uppercase',
              }}
            >
              {date.month}
            </div>
          </div>
          <div style={{ flex: 1, padding: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
              <div className="sd-mono" style={{ fontSize: 14, fontWeight: 700 }}>
                {time}
              </div>
              <StatusPill status={booking.status} size="sm" />
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.25 }}>{booking.facilityName}</div>
            <div
              style={{
                fontSize: 11.5,
                color: 'var(--text-3)',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Icon name="mapPin" size={11} />
              {campusName}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
