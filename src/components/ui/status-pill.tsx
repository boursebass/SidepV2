import type { CSSProperties } from 'react';
import type { Database } from '@/types/database';

type VerificationStatus = Database['public']['Enums']['verification_status'];
type BookingStatus = Database['public']['Enums']['booking_status'];
type PillStatus = VerificationStatus | BookingStatus;

type StatusToken = { label: string; bg: string; fg: string; dot: string };

const TOKENS: Record<PillStatus, StatusToken> = {
  sin_fotos:    { label: 'Sin verificar', bg: 'var(--surface-sunk)', fg: 'var(--text-2)',     dot: '#9098AA' },
  foto_basica:  { label: 'En revisión',   bg: 'var(--warning-50)',   fg: 'var(--warning)',    dot: '#B8770D' },
  verificado:   { label: 'Verificado',    bg: 'var(--success-50)',   fg: 'var(--success)',    dot: '#0E8C4A' },

  pending_review: { label: 'En revisión',   bg: 'var(--warning-50)',   fg: 'var(--warning)',     dot: '#B8770D' },
  approved:       { label: 'Aprobada',      bg: 'var(--info-50)',      fg: 'var(--itson-blue)',  dot: 'var(--itson-blue)' },
  auto_approved:  { label: 'Auto-aprobada', bg: 'var(--success-50)',   fg: 'var(--success)',     dot: '#0E8C4A' },
  cancelled:      { label: 'Cancelada',     bg: 'var(--surface-sunk)', fg: 'var(--text-2)',      dot: '#9098AA' },
  completed:      { label: 'Completada',    bg: 'var(--surface-sunk)', fg: 'var(--text-2)',      dot: '#9098AA' },
  no_show:        { label: 'Inasistencia',  bg: 'var(--danger-50)',    fg: 'var(--danger)',      dot: '#C2362B' },
};

type StatusPillProps = {
  status: PillStatus;
  label?: string;
  size?: 'sm' | 'md';
};

export function StatusPill({ status, label, size = 'md' }: StatusPillProps) {
  const t = TOKENS[status];
  const h = size === 'sm' ? 22 : 26;
  const style: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    height: h,
    padding: size === 'sm' ? '0 8px' : '0 10px',
    borderRadius: 999,
    background: t.bg,
    color: t.fg,
    fontSize: size === 'sm' ? 11.5 : 12.5,
    fontWeight: 600,
    letterSpacing: 0.1,
  };
  return (
    <span style={style}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: t.dot }} />
      {label ?? t.label}
    </span>
  );
}
