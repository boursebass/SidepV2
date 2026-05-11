'use client';

/**
 * Mock client-side store. Sustituye al auth real mientras se construye la UI.
 * REEMPLAZAR en Bloque 8 cuando se enchufe Supabase: el role/verification deben
 * venir de profiles via Server Actions, no de Context.
 */

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Database } from '@/types/database';

type VerificationStatus = Database['public']['Enums']['verification_status'];
type Campus = Database['public']['Enums']['campus'];
type Sport = Database['public']['Enums']['sport'];

type User = {
  name: string;
  studentId: string;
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

const initialState: AppState = {
  user: {
    name: 'Andrea Quiroz',
    studentId: '00018342',
    verification: 'verificado',
    isAdmin: false,
  },
  draft: {
    campus: null,
    sport: null,
    facility: null,
    slot: null,
    date: 'Hoy',
  },
};

type StoreValue = {
  state: AppState;
  setRole: (role: 'student' | 'admin') => void;
  setVerification: (v: VerificationStatus) => void;
  updateDraft: (patch: Partial<Draft>) => void;
  resetDraft: () => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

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
    setState((s) => ({ ...s, draft: initialState.draft }));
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
