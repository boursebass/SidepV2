'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Icon, type IconName } from '@/components/icons';
import { PotrosLogo } from '@/components/potros-logo';
import { useStore } from '@/lib/store';
import { cn } from '@/lib/utils';

type NavItem = { id: string; icon: IconName; label: string; badge?: string };

const STUDENT_NAV: NavItem[] = [
  { id: '/reservar',     icon: 'plus',   label: 'Reservar' },
  { id: '/reservas',     icon: 'ticket', label: 'Mis reservas' },
  { id: '/verificacion', icon: 'badge',  label: 'Verificación' },
];

const ADMIN_NAV: NavItem[] = [
  { id: '/admin/revisiones',    icon: 'log',      label: 'Revisiones', badge: '5' },
  { id: '/admin/usuarios',      icon: 'users',    label: 'Usuarios' },
  { id: '/admin/instalaciones', icon: 'building', label: 'Instalaciones' },
  { id: '/reservar',            icon: 'plus',     label: 'Reservar' },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { state, setRole } = useStore();
  const items = state.user.isAdmin ? ADMIN_NAV : STUDENT_NAV;

  const isActive = (id: string) =>
    pathname === id || pathname.startsWith(`${id}/`);

  const initials = state.user.name
    .split(' ')
    .map((n) => n[0])
    .filter((c): c is string => Boolean(c))
    .slice(0, 2)
    .join('');

  const homePath = state.user.isAdmin ? '/admin/revisiones' : '/reservar';

  return (
    <aside className="sw-aside">
      <Link
        href={homePath}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          padding: '4px 0 16px',
          textDecoration: 'none',
          color: 'inherit',
          cursor: 'pointer',
        }}
      >
        <PotrosLogo variant="cyan" size={130} priority />
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.4,
            textTransform: 'uppercase',
            opacity: 0.7,
          }}
        >
          SIDEP · Reservas
        </div>
      </Link>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: 4 }}>
        {items.map((it) => {
          const on = isActive(it.id);
          return (
            <Link
              key={it.id}
              href={it.id}
              className={cn('sw-nav-item', on && 'on')}
              style={{ textDecoration: 'none' }}
            >
              <Icon name={it.icon} size={18} stroke={on ? 2 : 1.6} />
              <span>{it.label}</span>
              {it.badge && <span className="sw-nav-badge">{it.badge}</span>}
            </Link>
          );
        })}
      </nav>

      <div style={{ flex: 1 }} />

      {/* Demo role switch — REMOVER en Bloque 8 cuando se enchufe auth real */}
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.06)',
          borderRadius: 12,
          padding: 10,
          marginBottom: 12,
          fontSize: 11.5,
        }}
      >
        <div
          style={{
            opacity: 0.7,
            marginBottom: 6,
            fontWeight: 600,
            letterSpacing: 0.4,
            textTransform: 'uppercase',
          }}
        >
          Demo
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {(['student', 'admin'] as const).map((r) => {
            const on = (r === 'admin') === state.user.isAdmin;
            return (
              <button
                key={r}
                onClick={() => {
                  setRole(r);
                  router.push(r === 'admin' ? '/admin/revisiones' : '/reservar');
                }}
                style={{
                  flex: 1,
                  padding: '6px 8px',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'pointer',
                  background: on ? 'var(--potros-yellow)' : 'rgba(255, 255, 255, 0.04)',
                  color: on ? 'var(--itson-blue-900)' : 'rgba(255, 255, 255, 0.85)',
                  fontWeight: 700,
                  fontSize: 11.5,
                  fontFamily: 'inherit',
                }}
              >
                {r === 'student' ? 'Estudiante' : 'Admin'}
              </button>
            );
          })}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: 10,
          borderRadius: 12,
          background: 'rgba(255, 255, 255, 0.04)',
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
            fontWeight: 700,
            fontSize: 14,
            letterSpacing: -0.3,
          }}
        >
          {initials}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 13,
              fontWeight: 600,
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {state.user.name}
          </div>
          <div className="sd-mono" style={{ fontSize: 11, opacity: 0.7 }}>
            {state.user.studentId}
          </div>
        </div>
      </div>
    </aside>
  );
}
