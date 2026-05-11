'use client';

import Image from 'next/image';
import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/icons';
import { CAMPUSES, FACILITIES, SPORTS } from '@/lib/data';

export default function AdminInstalacionesPage() {
  return (
    <>
      <PageHeader
        title="Instalaciones"
        subtitle={`${FACILITIES.length} canchas activas`}
        breadcrumb="Admin"
        actions={
          <Button variant="primary" size="md" full={false} icon={<Icon name="plus" size={16} />}>
            Nueva
          </Button>
        }
      />
      <Container style={{ paddingTop: 16, paddingBottom: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {FACILITIES.map((f) => {
            const campus = CAMPUSES.find((c) => c.id === f.campus);
            const sport = SPORTS.find((s) => s.id === f.sport);
            return (
              <Card
                key={f.id}
                padded={false}
                interactive
                style={{ padding: 14 }}
              >
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 12,
                      background: f.surfaceColor,
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {f.image ? (
                      <Image src={f.image} alt={f.name} fill sizes="56px" style={{ objectFit: 'cover' }} />
                    ) : (
                      sport && <Icon name={sport.icon} size={22} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 700, letterSpacing: -0.2 }}>{f.name}</div>
                    <div
                      style={{
                        display: 'flex',
                        gap: 10,
                        marginTop: 4,
                        fontSize: 11.5,
                        color: 'var(--text-3)',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span>{campus?.name}</span>
                      <span>· {sport?.name}</span>
                      <span>· {f.surface}</span>
                      <span className="sd-mono">· {f.opensAt}–{f.closesAt}</span>
                      <span>· cap. {f.capacity}</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    full={false}
                    icon={<Icon name="edit" size={14} />}
                  >
                    Editar
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </>
  );
}
