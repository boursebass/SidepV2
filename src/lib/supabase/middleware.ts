import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import type { Database } from '@/types/database';
import { env } from '@/lib/env';

/**
 * Edge middleware helper.
 *
 * RESPONSABILIDAD ÚNICA: refrescar la sesión de Supabase en cada request para que las
 * cookies estén frescas en RSC y Server Actions.
 *
 * NO HAGAS GUARDS AQUÍ. Lección de v1: redirects condicionales en middleware
 * causaron ERR_TOO_MANY_REDIRECTS. Los guards van en (auth)/layout.tsx,
 * (app)/layout.tsx y (admin)/layout.tsx.
 */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          for (const { name, value } of cookiesToSet) {
            request.cookies.set(name, value);
          }
          response = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
        },
      },
    },
  );

  // Toca getUser() para forzar el refresh — sin esto las cookies no rotan.
  await supabase.auth.getUser();

  return response;
}
