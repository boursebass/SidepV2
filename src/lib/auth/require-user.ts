import 'server-only';

import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  student_id: string | null;
  role: Database['public']['Enums']['user_role'];
  verification_status: Database['public']['Enums']['verification_status'];
  is_problematic: boolean;
};

/**
 * Llamar al inicio de cualquier layout/page que requiera sesión.
 * Si no hay user, redirige a /login. Si no hay profile, lo crea (defensa
 * adicional al trigger handle_new_auth_user en SQL).
 *
 * Pendiente de activación: el mock store en src/lib/store.tsx provee data
 * sintética. Para enchufar este guard real, agregar al inicio de
 * src/app/(app)/layout.tsx:
 *
 *     const { user, profile } = await requireUser();
 */
export async function requireUser() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('id, email, full_name, student_id, role, verification_status, is_problematic')
    .eq('id', user.id)
    .single();

  if (error || !profile) {
    redirect('/login?reason=profile_missing');
  }

  return { user, profile: profile as Profile };
}
