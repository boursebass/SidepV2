import 'server-only';

import { redirect } from 'next/navigation';
import { requireUser, type Profile } from '@/lib/auth/require-user';

/**
 * Llamar al inicio de cualquier layout/page admin-only.
 * Wrap de requireUser que además exige role = 'admin'.
 *
 * Para activar: agregar al inicio de src/app/(admin)/layout.tsx (cuando exista):
 *
 *     const { user, profile } = await requireAdmin();
 */
export async function requireAdmin(): Promise<{ user: { id: string }; profile: Profile }> {
  const session = await requireUser();
  if (session.profile.role !== 'admin') {
    redirect('/reservar?reason=not_admin');
  }
  return session;
}
