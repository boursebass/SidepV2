'use client';

import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';
import { StoreProvider } from '@/lib/store';
import type { Database } from '@/types/database';

export type InitialProfile = {
  id: string;
  email: string;
  fullName: string;
  studentId: string;
  role: Database['public']['Enums']['user_role'];
  verification: Database['public']['Enums']['verification_status'];
} | null;

export function Providers({
  children,
  initialProfile,
}: {
  children: ReactNode;
  initialProfile: InitialProfile;
}) {
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <StoreProvider initialProfile={initialProfile}>{children}</StoreProvider>
    </ThemeProvider>
  );
}
