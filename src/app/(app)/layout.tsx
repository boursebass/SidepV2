import type { ReactNode } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { MobileTopbar } from '@/components/layout/mobile-topbar';
import { MobileTabbar } from '@/components/layout/mobile-tabbar';
import { requireUser } from '@/lib/auth/require-user';

/**
 * Shell del área autenticada.
 *
 * Guard real: `requireUser()` valida sesión + carga profile desde DB. Si no
 * hay sesión, redirige a /login. Si no hay profile (caso bug), redirige con
 * reason. El profile se podrá pasar al StoreProvider en una siguiente pasada
 * cuando migremos las pages de mock a queries reales.
 *
 * - Desktop ≥960px: Sidebar fijo a la izquierda (256px) + main scroll-only.
 * - Móvil: MobileTopbar arriba + main + MobileTabbar sticky abajo.
 */
export default async function AppLayout({ children }: { children: ReactNode }) {
  await requireUser();

  return (
    <div className="sw-app">
      <Sidebar />
      <main className="sw-main">
        <MobileTopbar />
        <div className="sw-main-scroll">{children}</div>
        <MobileTabbar />
      </main>
    </div>
  );
}
