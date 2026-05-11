'use client';

import type { InputHTMLAttributes, ReactNode } from 'react';

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> & {
  prefix?: ReactNode;
  suffix?: ReactNode;
  invalid?: boolean;
};

export function Input({
  prefix,
  suffix,
  invalid = false,
  type = 'text',
  ...rest
}: InputProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        height: 50,
        padding: '0 14px',
        background: 'var(--surface)',
        border: `1px solid ${invalid ? 'var(--danger)' : 'var(--border-strong)'}`,
        borderRadius: 12,
      }}
    >
      {prefix && <div style={{ color: 'var(--text-3)', display: 'inline-flex' }}>{prefix}</div>}
      <input
        type={type}
        style={{
          border: 'none',
          outline: 'none',
          flex: 1,
          background: 'transparent',
          fontSize: 16,
          fontFamily: 'inherit',
          color: 'var(--text)',
          minWidth: 0,
        }}
        {...rest}
      />
      {suffix && <div style={{ display: 'inline-flex', alignItems: 'center' }}>{suffix}</div>}
    </div>
  );
}
