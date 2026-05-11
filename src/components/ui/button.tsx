'use client';

import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';

type Variant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger';
type Size = 'lg' | 'md' | 'sm';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  full?: boolean;
};

const SIZES: Record<Size, CSSProperties> = {
  lg: { height: 52, fontSize: 16, borderRadius: 14, padding: '0 18px' },
  md: { height: 42, fontSize: 14.5, borderRadius: 12, padding: '0 16px' },
  sm: { height: 34, fontSize: 13.5, borderRadius: 10, padding: '0 12px' },
};

const VARIANTS: Record<Variant, CSSProperties> = {
  primary:   { background: 'var(--itson-blue)', color: '#fff', boxShadow: 'var(--shadow-2)' },
  accent:    { background: 'var(--potros-yellow)', color: 'var(--itson-blue-900)', boxShadow: 'var(--shadow-2)' },
  secondary: { background: 'var(--surface)', color: 'var(--text)', boxShadow: 'inset 0 0 0 1px var(--border-strong)' },
  ghost:     { background: 'transparent', color: 'var(--text)' },
  danger:    { background: 'var(--surface)', color: 'var(--danger)', boxShadow: 'inset 0 0 0 1px var(--border-strong)' },
};

export function Button({
  children,
  variant = 'primary',
  size = 'lg',
  icon,
  full = true,
  disabled,
  style,
  type = 'button',
  ...rest
}: ButtonProps) {
  const base: CSSProperties = {
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'inherit',
    fontWeight: 600,
    letterSpacing: -0.1,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: full ? '100%' : undefined,
    transition: 'transform .08s, box-shadow .15s, background .15s',
    opacity: disabled ? 0.5 : 1,
  };
  return (
    <button
      type={type}
      disabled={disabled}
      style={{ ...base, ...SIZES[size], ...VARIANTS[variant], ...style }}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
