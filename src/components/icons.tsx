import type { CSSProperties, SVGProps } from 'react';

const PATHS = {
  arrowLeft:    'M15 18l-6-6 6-6',
  arrowRight:   'M9 6l6 6-6 6',
  chevronDown:  'M6 9l6 6 6-6',
  chevronRight: 'M9 6l6 6-6 6',
  close:        'M18 6L6 18M6 6l12 12',
  check:        'M5 12l5 5L20 7',
  plus:         'M12 5v14M5 12h14',
  search:       'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-4.35-4.35',
  more:         'M5 12h.01M12 12h.01M19 12h.01',
  filter:       'M4 6h16M7 12h10M10 18h4',
  settings:     'M12 8a4 4 0 100 8 4 4 0 000-8zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09a1.65 1.65 0 00-1.08-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z',

  shieldCheck: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4',
  clock:       'M12 7v5l3 2 M12 22a10 10 0 110-20 10 10 0 010 20z',
  alertTri:    'M12 9v4 M12 17h.01 M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z',
  ban:         'M12 22a10 10 0 110-20 10 10 0 010 20z M5 5l14 14',

  qr:          'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h-3z M19 14v3 M14 19h3 M19 19h2 M14 17h3v3 M5.5 5.5h2v2h-2z M16.5 5.5h2v2h-2z M5.5 16.5h2v2h-2z',
  mapPin:      'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1118 0z M12 13a3 3 0 100-6 3 3 0 000 6z',
  calendar:    'M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4',
  trophy:      'M8 21h8 M12 17v4 M7 4h10v5a5 5 0 01-10 0V4z M17 5h3v3a3 3 0 01-3 3 M7 5H4v3a3 3 0 003 3',
  ticket:      'M2 9a2 2 0 012-2h16a2 2 0 012 2v2a2 2 0 100 4v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2a2 2 0 100-4V9z M13 5v2 M13 11v2 M13 17v2',
  user:        'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z',
  users:       'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 11a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75',
  camera:      'M14.5 4l1.5 2H21a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V7a1 1 0 011-1h5l1.5-2h5z M12 17a4 4 0 100-8 4 4 0 000 8z',
  upload:      'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4 M17 8l-5-5-5 5 M12 3v12',
  mail:        'M3 5h18v14H3z M3 5l9 7 9-7',
  log:         'M9 11l3 3L22 4 M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11',
  home:        'M3 11l9-8 9 8v10a2 2 0 01-2 2h-4v-7H9v7H5a2 2 0 01-2-2V11z',
  list:        'M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01',
  bell:        'M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9 M13.7 21a2 2 0 01-3.4 0',
  flame:       'M12 22a8 8 0 008-8c0-5-4-7-4-12 0 0-3 2-4 6-1-2-2-3-4-3 1 4-3 5-3 9a8 8 0 008 8z',
  swim:        'M2 18c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1 M5 13l4-4 4 2 4-4 M14 7a2 2 0 11-4 0 2 2 0 014 0z',
  basketball:  'M12 22a10 10 0 110-20 10 10 0 010 20z M2 12h20 M12 2v20 M5 5c4 4 10 4 14 0 M5 19c4-4 10-4 14 0',
  football:    'M12 22a10 10 0 110-20 10 10 0 010 20z M12 8l-3 3 1.5 4h3L15 11z M12 8V4 M9 11l-4-1 M15 11l4-1 M10.5 15L9 19 M13.5 15l1.5 4',
  volleyball:  'M12 22a10 10 0 110-20 10 10 0 010 20z M12 2c3 4 3 14 0 20 M12 2c-3 4-3 14 0 20 M2 12h20',
  tennis:      'M12 22a10 10 0 110-20 10 10 0 010 20z M5 5c4 4 10 4 14 0 M5 19c4-4 10-4 14 0',
  dumbbell:    'M2 12h2 M20 12h2 M5 6v12 M19 6v12 M9 7v10 M15 7v10 M9 12h6',
  pingPong:    'M5.5 18.5a4 4 0 105.66-5.66l8.49-8.49a2 2 0 00-2.83-2.83l-8.49 8.49a4 4 0 00-2.83 8.49z M16 16l4 4',
  flag:        'M4 22V4 M4 4h13l-2 4 2 4H4',
  scoreboard:  'M3 5h18v10H3z M7 19h10 M12 15v4',
  moon:        'M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z',
  sun:         'M12 7a5 5 0 100 10 5 5 0 000-10z M12 1v2 M12 21v2 M4.22 4.22l1.42 1.42 M18.36 18.36l1.42 1.42 M1 12h2 M21 12h2 M4.22 19.78l1.42-1.42 M18.36 5.64l1.42-1.42',
  send:        'M22 2L11 13 M22 2l-7 20-4-9-9-4 20-7z',
  link:        'M10 13a5 5 0 007 0l4-4a5 5 0 00-7-7l-1 1 M14 11a5 5 0 00-7 0l-4 4a5 5 0 007 7l1-1',
  reload:      'M21 12a9 9 0 11-3-6.7L21 8 M21 3v5h-5',
  building:    'M3 21h18 M5 21V7l7-4 7 4v14 M9 9h.01 M15 9h.01 M9 13h.01 M15 13h.01 M9 17h.01 M15 17h.01',
  edit:        'M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7 M18 2l4 4-12 12H6v-4z',
  trash:       'M3 6h18 M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2 M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6',
  badge:       'M5 22V4l7-2 7 2v18l-7-3-7 3z M12 7v5 M9.5 9.5h5',
  keyboard:    'M2 6h20v12H2z M6 10h.01 M10 10h.01 M14 10h.01 M18 10h.01 M7 14h10',
} as const;

export type IconName = keyof typeof PATHS;

type IconProps = Omit<SVGProps<SVGSVGElement>, 'name' | 'stroke' | 'fill' | 'width' | 'height'> & {
  name: IconName;
  size?: number;
  stroke?: number;
  fill?: boolean;
  style?: CSSProperties;
};

export function Icon({ name, size = 18, stroke = 1.6, fill = false, style, ...rest }: IconProps) {
  const d = PATHS[name];
  const paths = d.split(' M').map((p, i) => (i === 0 ? p : 'M' + p));
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0, ...style }}
      {...rest}
    >
      {paths.map((p, i) => (
        <path key={i} d={p} />
      ))}
    </svg>
  );
}

type PotrosMarkProps = {
  size?: number;
  mono?: boolean;
};

export function PotrosMark({ size = 40, mono = false }: PotrosMarkProps) {
  const blue = mono ? 'currentColor' : '#002F87';
  const yellow = mono ? 'currentColor' : '#FFFFFF';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{ flexShrink: 0 }}>
      <rect x="0" y="0" width="64" height="64" rx="14" fill={blue} />
      <path
        d="M14 46 L14 28 Q14 18 24 16 L34 14 Q42 13 46 18 L50 24 L50 30 L44 30 L44 26 Q42 22 36 23 L28 25 Q22 27 22 32 L22 46 Z"
        fill={yellow}
      />
      <rect x="14" y="46" width="36" height="4" fill={yellow} />
      <circle cx="40" cy="22" r="1.6" fill={blue} />
    </svg>
  );
}
