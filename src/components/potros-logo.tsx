import Image from 'next/image';

type PotrosLogoProps = {
  /**
   * `cyan`: PNG oficial Potros ITSON (caballo cyan + texto "POTROS ITSON"). Para fondos claros.
   * `white`: SVG silueta blanca con "POTROS" debajo. Para fondos oscuros (azul ITSON).
   */
  variant?: 'cyan' | 'white';
  size?: number;
  priority?: boolean;
};

export function PotrosLogo({ variant = 'cyan', size = 120, priority = false }: PotrosLogoProps) {
  const src = variant === 'white' ? '/logo-itson.svg' : '/logo-itson.png';
  return (
    <Image
      src={src}
      alt="Potros ITSON"
      width={size}
      height={size}
      priority={priority}
      style={{ width: size, height: 'auto', objectFit: 'contain', flexShrink: 0 }}
    />
  );
}
