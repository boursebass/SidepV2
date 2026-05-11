'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Icon, type IconName } from '@/components/icons';

const OPTIONS: { value: 'light' | 'dark' | 'system'; label: string; icon: IconName }[] = [
  { value: 'light',  label: 'Claro',    icon: 'sun' },
  { value: 'dark',   label: 'Oscuro',   icon: 'moon' },
  { value: 'system', label: 'Sistema',  icon: 'settings' },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div style={{ height: 44, background: 'var(--surface-sunk)', borderRadius: 12 }} />;
  }

  return (
    <div
      style={{
        display: 'flex',
        gap: 4,
        padding: 4,
        background: 'var(--surface-sunk)',
        borderRadius: 12,
      }}
    >
      {OPTIONS.map((o) => {
        const on = theme === o.value;
        return (
          <button
            key={o.value}
            onClick={() => setTheme(o.value)}
            style={{
              flex: 1,
              padding: '8px 10px',
              borderRadius: 9,
              border: 'none',
              cursor: 'pointer',
              background: on ? 'var(--surface)' : 'transparent',
              color: on ? 'var(--text)' : 'var(--text-2)',
              fontWeight: on ? 700 : 500,
              fontSize: 13,
              fontFamily: 'inherit',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              boxShadow: on ? 'var(--shadow-1)' : 'none',
              transition: 'background .15s, color .15s',
            }}
          >
            <Icon name={o.icon} size={15} stroke={on ? 2 : 1.6} />
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
