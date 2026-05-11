type QrProps = {
  /**
   * Optional deterministic seed. Distintos tokens generan un patrón distinto pero
   * estable, para que el QR no parpadee entre renders. En Bloque 5 se reemplaza
   * por un canvas real generado con la librería `qrcode` desde el token firmado.
   */
  seed?: string;
  size?: number;
  framed?: boolean;
};

function hash(str: string): number {
  let h = 73;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h || 73;
}

export function QR({ seed = 'sidep', size = 200, framed = true }: QrProps) {
  const cells = 25;
  const cell = size / cells;

  let s = hash(seed);
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };

  const dots: { x: number; y: number }[] = [];
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      const inFinder =
        (x < 7 && y < 7) ||
        (x > cells - 8 && y < 7) ||
        (x < 7 && y > cells - 8);
      if (inFinder) continue;
      if (rand() > 0.55) dots.push({ x, y });
    }
  }

  const finder = (cx: number, cy: number, key: string) => (
    <g key={key}>
      <rect x={cx} y={cy} width={cell * 7} height={cell * 7} fill="#000" />
      <rect x={cx + cell} y={cy + cell} width={cell * 5} height={cell * 5} fill="#fff" />
      <rect x={cx + cell * 2} y={cy + cell * 2} width={cell * 3} height={cell * 3} fill="#000" />
    </g>
  );

  const code = (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <rect width={size} height={size} fill="#fff" />
      {finder(0, 0, 'tl')}
      {finder((cells - 7) * cell, 0, 'tr')}
      {finder(0, (cells - 7) * cell, 'bl')}
      {dots.map((d, i) => (
        <rect key={i} x={d.x * cell} y={d.y * cell} width={cell} height={cell} fill="#000" />
      ))}
    </svg>
  );

  if (!framed) return code;

  return (
    <div
      style={{
        padding: 14,
        background: '#fff',
        borderRadius: 18,
        boxShadow: '0 0 0 4px var(--potros-yellow), var(--shadow-2)',
        display: 'inline-block',
      }}
    >
      {code}
    </div>
  );
}
