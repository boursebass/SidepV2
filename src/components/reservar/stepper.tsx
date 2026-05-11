'use client';

type StepperProps = {
  step: 1 | 2 | 3 | 4;
};

const STEPS = [
  { n: 1, label: 'Campus' },
  { n: 2, label: 'Deporte' },
  { n: 3, label: 'Instalación' },
  { n: 4, label: 'Horario' },
];

export function Stepper({ step }: StepperProps) {
  return (
    <div className="sw-only-desk" style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '4px 0 12px' }}>
      {STEPS.map((s, i) => {
        const done = step > s.n;
        const active = step === s.n;
        return (
          <div key={s.n} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 26,
                height: 26,
                borderRadius: 999,
                background: active ? 'var(--itson-blue)' : done ? 'var(--success)' : 'var(--surface-sunk)',
                color: active || done ? '#fff' : 'var(--text-3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 12,
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
              }}
            >
              {s.n}
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: active ? 'var(--text)' : 'var(--text-3)',
              }}
            >
              {s.label}
            </div>
            {i < STEPS.length - 1 && (
              <div style={{ width: 28, height: 2, background: done ? 'var(--success)' : 'var(--border)', borderRadius: 2 }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function StepDots({ step, total }: { step: number; total: number }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 3,
            width: 18,
            borderRadius: 2,
            background: i < step ? 'var(--potros-yellow)' : 'rgba(255, 255, 255, 0.25)',
          }}
        />
      ))}
    </div>
  );
}
