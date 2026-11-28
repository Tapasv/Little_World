import { useEffect, useState } from 'react';

// Breathing heart. Scale is a CSS transition (GPU) and the glow is a static
// radial gradient, so there's no per-frame filter or JS work.
export default function HeartGlow({ breath, size = 150 }) {
  const [scale, setScale] = useState(0.85);
  useEffect(() => {
    const id = requestAnimationFrame(() => setScale(breath.scale));
    return () => cancelAnimationFrame(id);
  }, [breath.scale]);
  return (
    <div className="relative" style={{ width: size, height: size, transform: `scale(${scale})`, transition: `transform ${breath.s}s ease-in-out`, willChange: 'transform' }}>
      <div className="absolute -inset-1/2 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,127,165,.5) 0%, rgba(255,127,165,0) 62%)' }} aria-hidden="true" />
      <svg viewBox="0 0 24 24" width="100%" height="100%" className="relative" aria-hidden="true">
        <defs>
          <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb3cb" /><stop offset="1" stopColor="#ff6b95" /></linearGradient>
        </defs>
        <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 4.5 6.4 4.5c2 0 3.6 1.1 5.6 3.2 2-2.1 3.6-3.2 5.6-3.2 3.7 0 5.5 3.9 4 7.3C19.5 16.4 12 21 12 21z" fill="url(#hg)" />
      </svg>
    </div>
  );
}
