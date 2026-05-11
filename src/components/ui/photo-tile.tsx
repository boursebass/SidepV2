import type { CSSProperties } from 'react';
import { Icon, type IconName } from '@/components/icons';

type Tone = 'neutral' | 'blue' | 'yellow';

const TONES: Record<Tone, { bg: string; fg: string }> = {
  neutral: { bg: 'var(--surface-sunk)',     fg: 'var(--text-3)' },
  blue:    { bg: 'var(--itson-blue-50)',    fg: 'var(--itson-blue)' },
  yellow:  { bg: 'var(--potros-yellow-50)', fg: 'var(--warning)' },
};

type PhotoTileProps = {
  label?: string;
  tone?: Tone;
  dashed?: boolean;
  height?: number;
  icon?: IconName;
  badge?: string;
  style?: CSSProperties;
};

export function PhotoTile({
  label = 'Foto',
  tone = 'neutral',
  dashed = false,
  height = 120,
  icon = 'camera',
  badge,
  style,
}: PhotoTileProps) {
  const t = TONES[tone];
  return (
    <div
      style={{
        height,
        borderRadius: 12,
        background: t.bg,
        color: t.fg,
        border: dashed ? '1.5px dashed var(--border-strong)' : '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        position: 'relative',
        ...style,
      }}
    >
      <Icon name={icon} size={26} />
      {label && <div style={{ fontSize: 12.5, fontWeight: 500 }}>{label}</div>}
      {badge && (
        <div
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            fontSize: 10.5,
            fontWeight: 700,
            padding: '3px 7px',
            borderRadius: 999,
            background: 'rgba(0, 0, 0, 0.55)',
            color: '#fff',
            letterSpacing: 0.3,
            textTransform: 'uppercase',
          }}
        >
          {badge}
        </div>
      )}
    </div>
  );
}
