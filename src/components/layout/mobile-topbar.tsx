'use client';

import { usePathname } from 'next/navigation';

const TITLES: Record<string, { title: string; subtitle?: string }> = {
  '/reservar':                 { title: 'Reservar', subtitle: 'Elige campus y deporte' },
  '/reservar/sport':           { title: 'Reservar', subtitle: 'Paso 2 de 4' },
  '/reservar/facility':        { title: 'Reservar', subtitle: 'Paso 3 de 4' },
  '/reservar/slot':            { title: 'Reservar', subtitle: 'Paso 4 de 4' },
  '/reservas':                 { title: 'Mis reservas' },
  '/verificacion':             { title: 'Verificación' },
  '/perfil':                   { title: 'Perfil' },
  '/admin/revisiones':         { title: 'Revisiones' },
  '/admin/usuarios':           { title: 'Usuarios' },
  '/admin/instalaciones':      { title: 'Instalaciones' },
};

function resolve(pathname: string): { title: string; subtitle?: string } {
  if (TITLES[pathname]) return TITLES[pathname];
  if (pathname.startsWith('/reservas/')) return { title: 'Detalle de reserva' };
  if (pathname.startsWith('/admin/')) return { title: 'Admin' };
  return { title: 'SIDEP' };
}

export function MobileTopbar() {
  const pathname = usePathname();
  const { title, subtitle } = resolve(pathname);

  return (
    <div
      className="sw-topbar sw-mobbar"
      style={{
        padding: '14px 16px 16px',
        position: 'relative',
        paddingTop: 'max(14px, env(safe-area-inset-top))',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.3, lineHeight: 1.15 }}
          >
            {title}
          </div>
          {subtitle && (
            <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>
              {subtitle}
            </div>
          )}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: -2,
          height: 3,
          background: 'var(--potros-yellow)',
          borderRadius: 2,
        }}
      />
    </div>
  );
}
