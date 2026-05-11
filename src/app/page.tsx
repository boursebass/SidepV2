import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

/**
 * Root: si hay sesión activa → /reservar. Si no → /login.
 */
export default async function RootPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  redirect(user ? '/reservar' : '/login');
}
