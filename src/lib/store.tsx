'use client';

/**
 * Client-side store.
 *
 * - El `user` viene del profile real de Supabase (cargado server-side en root
 *   layout y pasado vía `initialProfile`). Si no hay sesión, usa un fallback
 *   genérico que solo se ve en /login (otras rutas están detrás de auth guard).
 * - El `draft` y el rol switch (admin/student) viven en client state porque
 *   son interacciones de UI.
 */

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Database } from '@/types/database';
import type { InitialProfile } from '@/app/providers';

type VerificationStatus = Database['public']['Enums']['verification_status'];
type Campus = Database['public']['Enums']['campus'];
type Sport = Database['public']['Enums']['sport'];

type User = {
  id: string | null;
  name: string;
  studentId: string;
  email: string;
  verification: VerificationStatus;
  isAdmin: boolean;
};

type Draft = {
  campus: Campus | null;
  sport: Sport | null;
  facility: string | null;
  slot: string | null;
  date: string;
};

export type AppState = {
  user: User;
  draft: Draft;
};

const FALLBACK_USER: User = {
  id: null,
  name: 'Invitado',
  studentId: '',
  email: '',
  verification: 'sin_fotos',
  isAdmin: false,
};

const initialDraft: Draft = {
  campus: null,
  sport: null,
  facility: null,
  slot: null,
  date: 'Hoy',
};

type StoreValue = {
  state: AppState;
  setRole: (role: 'student' | 'admin') => void;
  setVerification: (v: VerificationStatus) => void;
  updateDraft: (patch: Partial<Draft>) => void;
  resetDraft: () => void;
};

const StoreContext = createContext<StoreValue | null>(null);

function profileToUser(profile: InitialProfile): User {
  if (!profile) return FALLBACK_USER;
  return {
    id: profile.id,
    name: profile.fullName,
    studentId: profile.studentId,
    email: profile.email,
    verification: profile.verification,
    isAdmin: profile.role === 'admin',
  };
}

export function StoreProvider({
  children,
  initialProfile,
}: {
  children: ReactNode;
  initialProfile: InitialProfile;
}) {
  const [state, setState] = useState<AppState>(() => ({
    user: profileToUser(initialProfile),
    draft: initialDraft,
  }));

  const setRole = useCallback((role: 'student' | 'admin') => {
    setState((s) => ({ ...s, user: { ...s.user, isAdmin: role === 'admin' } }));
  }, []);

  const setVerification = useCallback((v: VerificationStatus) => {
    setState((s) => ({ ...s, user: { ...s.user, verification: v } }));
  }, []);

  const updateDraft = useCallback((patch: Partial<Draft>) => {
    setState((s) => ({ ...s, draft: { ...s.draft, ...patch } }));
  }, []);

  const resetDraft = useCallback(() => {
    setState((s) => ({ ...s, draft: initialDraft }));
  }, []);

  const value = useMemo<StoreValue>(
    () => ({ state, setRole, setVerification, updateDraft, resetDraft }),
    [state, setRole, setVerification, updateDraft, resetDraft],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within <StoreProvider>');
  return ctx;
}
