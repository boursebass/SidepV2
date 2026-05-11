import type { ReactNode } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { MobileTopbar } from '@/components/layout/mobile-topbar';
import { MobileTabbar } from '@/components/layout/mobile-tabbar';

/**
 * Shell de toda el área autenticada.
 *
 * - Desktop ≥960px: Sidebar fijo a la izquierda (256px) + main scroll-only.
 * - Móvil: MobileTopbar arriba + main + MobileTabbar sticky abajo.
 *
 * Auth real en Bloque 8: aquí va `await requireUser()` ANTES del return.
 * Por ahora el `<StoreProvider>` mock vive en root layout vía Providers.
 */
export default function AppLayout({ children }: { children: ReactNode }) {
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
