import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  padded?: boolean;
  interactive?: boolean;
};

export function Card({
  children,
  padded = true,
  interactive = false,
  className,
  style,
  ...rest
}: CardProps) {
  const base: CSSProperties = {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    boxShadow: 'var(--shadow-1)',
    padding: padded ? 16 : 0,
    cursor: interactive ? 'pointer' : 'default',
    transition: 'transform .1s, box-shadow .15s',
  };
  return (
    <div
      className={cn(interactive && 'sw-card-hover', className)}
      style={{ ...base, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}
