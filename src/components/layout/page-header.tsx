import type { ReactNode } from 'react';
import { Container } from '@/components/layout/container';

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  breadcrumb?: ReactNode;
  actions?: ReactNode;
};

export function PageHeader({ title, subtitle, breadcrumb, actions }: PageHeaderProps) {
  return (
    <div className="sw-page-header">
      <Container
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{ minWidth: 0 }}>
          {breadcrumb && (
            <div
              className="sw-only-desk"
              style={{
                fontSize: 12.5,
                color: 'var(--text-3)',
                fontWeight: 600,
                marginBottom: 4,
                letterSpacing: 0.2,
              }}
            >
              {breadcrumb}
            </div>
          )}
          <div
            className="sw-only-desk"
            style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.6, lineHeight: 1.1 }}
          >
            {title}
          </div>
          <div
            className="sw-only-mob"
            style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.3 }}
          >
            {title}
          </div>
          {subtitle && (
            <>
              <div
                className="sw-only-desk"
                style={{ fontSize: 13.5, color: 'var(--text-2)', marginTop: 4 }}
              >
                {subtitle}
              </div>
              <div
                className="sw-only-mob"
                style={{ fontSize: 12, opacity: 0.75, marginTop: 2 }}
              >
                {subtitle}
              </div>
            </>
          )}
        </div>
        {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
      </Container>
    </div>
  );
}
