'use server';

import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { env } from '@/lib/env';

/**
 * Server Action — magic link sign-in restringido a @potros.itson.edu.mx.
 *
 * Cuando el usuario active Bloque 8 con credenciales reales:
 *   1. Reemplazar `setSent(true)` en src/app/login/page.tsx por:
 *        const result = await signInWithMagicLink(formData);
 *        if (result.ok) setSent(true); else setError(result.error);
 *   2. Asegurar que src/app/auth/callback/route.ts esté presente (sí, está).
 *   3. En Supabase Dashboard → Auth → URL Configuration:
 *        Site URL = NEXT_PUBLIC_SITE_URL
 *        Redirect URLs = NEXT_PUBLIC_SITE_URL + /auth/callback
 *        Email Auth → Magic Link enabled.
 */

// El localpart del correo institucional: nombre.apellido + matrícula.
// Ej: "sebastian.sanchez261121" → sebastian.sanchez261121@potros.itson.edu.mx
const FormSchema = z.object({
  emailLocal: z
    .string()
    .min(3, 'Muy corto')
    .max(64, 'Muy largo')
    .regex(/^[a-z0-9._-]+$/i, 'Solo letras, números, puntos, guiones'),
});

export type SignInResult =
  | { ok: true }
  | { ok: false; error: string };

export async function signInWithMagicLink(formData: FormData): Promise<SignInResult> {
  const parsed = FormSchema.safeParse({
    emailLocal: formData.get('emailLocal'),
  });

  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Correo inválido' };
  }

  const email = `${parsed.data.emailLocal.toLowerCase()}@potros.itson.edu.mx`;
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
      shouldCreateUser: true,
    },
  });

  if (error) {
    console.error('[login] signInWithOtp failed:', error.message);
    return { ok: false, error: 'No pudimos enviar el enlace. Intenta de nuevo en unos segundos.' };
  }

  return { ok: true };
}
