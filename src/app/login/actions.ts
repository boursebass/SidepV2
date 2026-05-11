'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

/**
 * Auth con email+password, restringido a localpart + @potros.itson.edu.mx.
 * El trigger SQL `enforce_potros_domain` aplica una segunda capa de
 * validación en DB para que ningún email externo entre por más bypass UI.
 */

const EmailLocalSchema = z
  .string()
  .min(3, 'Correo muy corto')
  .max(64, 'Correo muy largo')
  .regex(/^[a-z0-9._-]+$/i, 'Solo letras, números, puntos, guiones');

const PasswordSchema = z
  .string()
  .min(8, 'Contraseña mínimo 8 caracteres')
  .max(72, 'Contraseña muy larga');

const FullNameSchema = z
  .string()
  .min(2, 'Nombre completo requerido')
  .max(120, 'Nombre muy largo');

export type AuthResult =
  | { ok: true; mode: 'signin' | 'signup' }
  | { ok: false; error: string };

function buildEmail(local: string) {
  return `${local.toLowerCase()}@potros.itson.edu.mx`;
}

export async function signInWithPassword(formData: FormData): Promise<AuthResult> {
  const local = EmailLocalSchema.safeParse(formData.get('emailLocal'));
  const pw = PasswordSchema.safeParse(formData.get('password'));
  if (!local.success) return { ok: false, error: local.error.issues[0]?.message ?? 'Correo inválido' };
  if (!pw.success) return { ok: false, error: pw.error.issues[0]?.message ?? 'Contraseña inválida' };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: buildEmail(local.data),
    password: pw.data,
  });

  if (error) {
    return { ok: false, error: 'Correo o contraseña incorrectos' };
  }
  return { ok: true, mode: 'signin' };
}

export async function signUpWithPassword(formData: FormData): Promise<AuthResult> {
  const local = EmailLocalSchema.safeParse(formData.get('emailLocal'));
  const pw = PasswordSchema.safeParse(formData.get('password'));
  const name = FullNameSchema.safeParse(formData.get('fullName'));
  if (!local.success) return { ok: false, error: local.error.issues[0]?.message ?? 'Correo inválido' };
  if (!pw.success) return { ok: false, error: pw.error.issues[0]?.message ?? 'Contraseña inválida' };
  if (!name.success) return { ok: false, error: name.error.issues[0]?.message ?? 'Nombre inválido' };

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: buildEmail(local.data),
    password: pw.data,
    options: {
      data: { full_name: name.data },
    },
  });

  if (error) {
    const msg = error.message.toLowerCase();
    if (msg.includes('already registered') || msg.includes('already been registered')) {
      return { ok: false, error: 'Este correo ya está registrado. Inicia sesión.' };
    }
    return { ok: false, error: error.message };
  }
  return { ok: true, mode: 'signup' };
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/login');
}
