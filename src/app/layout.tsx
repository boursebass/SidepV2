import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { Providers, type InitialProfile } from '@/app/providers';
import { createClient } from '@/lib/supabase/server';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'SIDEP — Reservas deportivas Potros ITSON',
  description:
    'Sistema de reservas deportivas para la comunidad Potros ITSON. Reserva canchas en Campus Sur y Centro.',
};

/**
 * Root layout async — carga el profile si hay sesión y lo pasa a Providers.
 * Cuando no hay sesión, `initialProfile` es null y el StoreProvider arranca
 * sin user (queda OK para /login y demás rutas públicas).
 */
export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let initialProfile: InitialProfile = null;
  if (user) {
    const { data } = await supabase
      .from('profiles')
      .select('id, email, full_name, student_id, role, verification_status')
      .eq('id', user.id)
      .single();
    if (data) {
      initialProfile = {
        id: data.id,
        email: data.email,
        fullName: data.full_name ?? data.email.split('@')[0] ?? 'Usuario',
        studentId: data.student_id ?? data.email.split('@')[0]?.split('.').pop() ?? '',
        role: data.role,
        verification: data.verification_status,
      };
    }
  }

  return (
    <html lang="es" suppressHydrationWarning className={geistSans.variable}>
      <body>
        <Providers initialProfile={initialProfile}>{children}</Providers>
      </body>
    </html>
  );
}
