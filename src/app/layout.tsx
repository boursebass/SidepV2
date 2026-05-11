import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import { Providers } from '@/app/providers';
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={geistSans.variable}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
