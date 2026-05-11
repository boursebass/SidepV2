import 'server-only';

import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
import type { Database } from '@/types/database';
import { env } from '@/lib/env';

/**
 * Server client (RSC + Server Actions + Route Handlers).
 *
 * - Lee/escribe cookies del request actual vía `next/headers`.
 * - El `set` puede tirar dentro de un RSC puro (Next no permite mutar cookies en render);
 *   lo envolvemos en try/catch para que la lectura siga funcionando — el refresh real
 *   ocurre en `middleware.ts` y en Server Actions / Route Handlers.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            for (const { name, value, options } of cookiesToSet) {
              cookieStore.set(name, value, options);
            }
          } catch {
            // Render context — middleware se encarga del refresh.
          }
        },
      },
    },
  );
}

/**
 * Service-role client. Bypassa RLS. ÚSALO SOLO en Server Actions / cron / webhooks
 * cuando necesites operar sobre tablas que el usuario no debe tocar (ej. audit_log,
 * decisiones de verificación, marcar no_show desde cron).
 *
 * NUNCA expongas este client al cliente. Nunca lo importes desde un Client Component.
 */
import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export function createServiceClient() {
  return createSupabaseClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    },
  );
}
