import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { env } from '@/lib/env';

/**
 * Magic link callback — Supabase redirige aquí con ?code=... después del clic
 * en el enlace mágico del correo. Intercambiamos el code por una sesión y
 * mandamos al destino post-login.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const next = searchParams.get('next') ?? '/reservar';

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${env.NEXT_PUBLIC_SITE_URL}${next}`);
    }
    console.error('[auth/callback] exchangeCodeForSession failed:', error.message);
  }

  return NextResponse.redirect(`${env.NEXT_PUBLIC_SITE_URL}/login?error=callback_failed`);
}
