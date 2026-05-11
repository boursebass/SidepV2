'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Icon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BookingCard } from '@/components/booking/booking-card';
import { bookingsByTab } from '@/lib/data';
import Link from 'next/link';

type Tab = 'proximas' | 'pasadas' | 'canceladas';

const TABS: { id: Tab; label: string }[] = [
  { id: 'proximas',   label: 'Próximas' },
  { id: 'pasadas',    label: 'Pasadas' },
  { id: 'canceladas', label: 'Canceladas' },
];

export default function ReservasPage() {
  const [tab, setTab] = useState<Tab>('proximas');
  const items = bookingsByTab(tab);
  const counts = {
    proximas:   bookingsByTab('proximas').length,
    pasadas:    bookingsByTab('pasadas').length,
    canceladas: bookingsByTab('canceladas').length,
  };

  return (
    <>
      <PageHeader
        title="Mis reservas"
        subtitle={`${counts.proximas} próximas · ${counts.pasadas} pasadas`}
        actions={
          <Link href="/reservar" style={{ textDecoration: 'none' }}>
            <Button variant="primary" size="md" full={false} icon={<Icon name="plus" size={16} />}>
              Nueva
            </Button>
          </Link>
        }
      />
      <Container style={{ paddingTop: 16, paddingBottom: 32 }}>
        <div
          style={{
            display: 'flex',
            gap: 4,
            borderBottom: '1px solid var(--border)',
            marginBottom: 16,
          }}
        >
          {TABS.map((t) => {
            const on = t.id === tab;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  padding: '12px 12px',
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: on ? 'var(--itson-blue)' : 'var(--text-3)',
                  borderBottom: `2.5px solid ${on ? 'var(--itson-blue)' : 'transparent'}`,
                  marginBottom: -1,
                  background: 'transparent',
                  border: 'none',
                  borderBottomStyle: 'solid',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {t.label}
                <span style={{ marginLeft: 6, fontSize: 12, color: 'var(--text-3)' }}>
                  ({counts[t.id]})
                </span>
              </button>
            );
          })}
        </div>

        {items.length === 0 ? (
          <Card style={{ padding: 32, textAlign: 'center' }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: 'var(--surface-sunk)',
                color: 'var(--text-3)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
              }}
            >
              <Icon name="ticket" size={26} />
            </div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>
              {tab === 'proximas' && 'Sin reservas próximas'}
              {tab === 'pasadas' && 'Sin reservas pasadas'}
              {tab === 'canceladas' && 'Sin reservas canceladas'}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 6 }}>
              {tab === 'proximas'
                ? 'Cuando reserves una cancha, aparecerá aquí.'
                : 'Tu historial está limpio.'}
            </div>
            {tab === 'proximas' && (
              <div style={{ marginTop: 16 }}>
                <Link href="/reservar" style={{ textDecoration: 'none' }}>
                  <Button variant="primary" size="md" full={false}>
                    Reservar ahora
                  </Button>
                </Link>
              </div>
            )}
          </Card>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {items.map((b) => (
              <BookingCard key={b.id} booking={b} />
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
