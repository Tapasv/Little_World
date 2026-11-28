import { useEffect, useState } from 'react';

const phases = [
  { label: 'Breathe in', s: 4, scale: 1.4 },
  { label: 'Hold', s: 4, scale: 1.4 },
  { label: 'Breathe out', s: 6, scale: 0.85 },
];

export default function useBreath(active = true) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    const t = setTimeout(() => setI((p) => (p + 1) % phases.length), phases[i].s * 1000);
    return () => clearTimeout(t);
  }, [i, active]);
  return phases[i];
}
