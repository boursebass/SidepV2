'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon, type IconName } from '@/components/icons';
import { useStore } from '@/lib/store';

type Tab = { id: string; icon: IconName; label: string };

const STUDENT_TABS: Tab[] = [
  { id: '/reservar',     icon: 'plus',   label: 'Reservar' },
  { id: '/reservas',     icon: 'ticket', label: 'Mis reservas' },
  { id: '/verificacion', icon: 'badge',  label: 'Verificación' },
  { id: '/perfil',       icon: 'user',   label: 'Perfil' },
];

const ADMIN_TABS: Tab[] = [
  { id: '/admin/revisiones',    icon: 'log',      label: 'Revisiones' },
  { id: '/admin/usuarios',      icon: 'users',    label: 'Usuarios' },
  { id: '/admin/instalaciones', icon: 'building', label: 'Canchas' },
];

export function MobileTabbar() {
  const pathname = usePathname();
  const { state } = useStore();
  const tabs = state.user.isAdmin ? ADMIN_TABS : STUDENT_TABS;

  return (
    <div
      className="sw-mobnav"
      style={{
        display: 'flex',
        padding: '6px 4px',
        paddingBottom: 'max(6px, env(safe-area-inset-bottom))',
      }}
    >
      {tabs.map((t) => {
        const on = pathname === t.id || pathname.startsWith(`${t.id}/`);
        return (
          <Link
            key={t.id}
            href={t.id}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              padding: '6px 0 4px',
              color: on ? 'var(--itson-blue)' : 'var(--text-3)',
              position: 'relative',
              textDecoration: 'none',
            }}
          >
            <Icon name={t.icon} size={22} stroke={on ? 2 : 1.5} />
            <span style={{ fontSize: 10.5, fontWeight: on ? 700 : 500 }}>
              {t.label}
            </span>
            {on && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  width: 22,
                  height: 2,
                  borderRadius: 2,
                  background: 'var(--potros-yellow)',
                }}
              />
            )}
          </Link>
        );
      })}
    </div>
  );
}
