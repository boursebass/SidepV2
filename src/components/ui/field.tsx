import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '@/components/icons';

type FieldProps = {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
  style?: CSSProperties;
};

export function Field({ label, hint, error, children, style }: FieldProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-2)' }}>
          {label}
        </label>
      )}
      {children}
      {error ? (
        <div style={{ fontSize: 12, color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon name="alertTri" size={13} />
          {error}
        </div>
      ) : (
        hint && <div style={{ fontSize: 12, color: 'var(--text-3)' }}>{hint}</div>
      )}
    </div>
  );
}
