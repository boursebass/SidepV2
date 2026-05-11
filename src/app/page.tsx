import { redirect } from 'next/navigation';

/**
 * Mock root: siempre manda a login.
 * Bloque 8 reemplaza por: si hay sesión, redirect a /reservar.
 */
export default function RootPage() {
  redirect('/login');
}
