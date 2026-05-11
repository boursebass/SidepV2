import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  style?: CSSProperties;
};

export function Container({ children, className, style, ...rest }: ContainerProps) {
  return (
    <div className={cn('sw-container', className)} style={style} {...rest}>
      {children}
    </div>
  );
}
