'use client';

import { useMemo, useState } from 'react';
import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Card } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { StatusPill } from '@/components/ui/status-pill';
import { Icon } from '@/components/icons';
import { ADMIN_USERS } from '@/lib/data';
import type { Database } from '@/types/database';

type VerifFilter = 'all' | Database['public']['Enums']['verification_status'];

export default function AdminUsuariosPage() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<VerifFilter>('all');

  const users = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ADMIN_USERS.filter((u) => {
      if (filter !== 'all' && u.verification !== filter) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.studentId.includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    });
  }, [query, filter]);

  return (
    <>
      <PageHeader title="Usuarios" subtitle={`${ADMIN_USERS.length} en total`} breadcrumb="Admin" />
      <Container style={{ paddingTop: 16, paddingBottom: 32 }}>
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Field>
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nombre, matrícula o correo…"
                prefix={<Icon name="search" size={16} />}
              />
            </Field>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {(['all', 'sin_fotos', 'foto_basica', 'verificado'] as const).map((f) => {
                const on = f === filter;
                const labels: Record<typeof f, string> = {
                  all:          'Todos',
                  sin_fotos:    'Sin verificar',
                  foto_basica:  'En revisión',
                  verificado:   'Verificados',
                };
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 999,
                      border: 'none',
                      cursor: 'pointer',
                      background: on ? 'var(--itson-blue)' : 'var(--surface-sunk)',
                      color: on ? '#fff' : 'var(--text-2)',
                      fontSize: 12,
                      fontWeight: 600,
                      fontFamily: 'inherit',
                    }}
                  >
                    {labels[f]}
                  </button>
                );
              })}
            </div>
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {users.length === 0 && (
            <Card style={{ padding: 28, textAlign: 'center', color: 'var(--text-2)', fontSize: 13 }}>
              No hay usuarios que coincidan con tu búsqueda.
            </Card>
          )}
          {users.map((u) => (
            <Card
              key={u.id}
              padded={false}
              interactive
              style={{ padding: 14 }}
            >
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: u.isProblematic ? 'var(--danger-50)' : 'var(--itson-blue-50)',
                    color: u.isProblematic ? 'var(--danger)' : 'var(--itson-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {u.name
                    .split(' ')
                    .map((n) => n[0])
                    .filter((c): c is string => Boolean(c))
                    .slice(0, 2)
                    .join('')}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: -0.2,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    {u.name}
                    {u.isProblematic && (
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          padding: '2px 6px',
                          borderRadius: 999,
                          background: 'var(--danger-50)',
                          color: 'var(--danger)',
                          letterSpacing: 0.4,
                          textTransform: 'uppercase',
                        }}
                      >
                        Bloqueado
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 3, fontSize: 11.5, color: 'var(--text-3)' }}>
                    <span className="sd-mono">{u.studentId}</span>
                    <span>· {u.bookings} reservas</span>
                    <span>· {u.noShows} no-shows</span>
                  </div>
                </div>
                <StatusPill status={u.verification} size="sm" />
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </>
  );
}
