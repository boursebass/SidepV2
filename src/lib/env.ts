import { z } from 'zod';

/**
 * Fail-fast env validation. Importa este archivo desde `lib/supabase/*` y
 * Server Actions; si falta una var, el build/server no arranca.
 *
 * Convenciones:
 *  - NEXT_PUBLIC_*  → expuestas al browser
 *  - resto          → solo server (no las pongas en componentes "use client")
 */

const serverSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20),

  NEXT_PUBLIC_SITE_URL: z.string().url(),

  RESEND_API_KEY: z.string().min(10),
  // Resend acepta tanto "user@dominio" como "Nombre <user@dominio>".
  RESEND_FROM: z.string().min(5).default('SIDEP <no-reply@potros.itson.edu.mx>'),

  CRON_SECRET: z.string().min(16),

  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
});

const clientSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20),
  NEXT_PUBLIC_SITE_URL: z.string().url(),
});

const isServer = typeof window === 'undefined';

function parseEnv() {
  const schema = isServer ? serverSchema : clientSchema;
  const parsed = schema.safeParse(process.env);

  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  • ${i.path.join('.')}: ${i.message}`)
      .join('\n');
    // En el server tirar tira el proceso. En el cliente, log para detectar leaks.
    const msg = `❌ Invalid environment variables:\n${issues}`;
    if (isServer) throw new Error(msg);
    console.error(msg);
  }
  return parsed.success ? parsed.data : ({} as z.infer<typeof serverSchema>);
}

export const env = parseEnv() as z.infer<typeof serverSchema>;
