import { useMemo } from 'react';

const r = (a, b) => a + Math.random() * (b - a);

export default function FloatingBg() {
  const { hearts, stars, clouds, flies } = useMemo(
    () => ({
      hearts: Array.from({ length: 8 }, (_, i) => ({ id: i, e: ['💗', '💕', '🌸', '💖'][i % 4], left: r(0, 96), size: r(12, 26), dur: r(14, 26), delay: -r(0, 24) })),
      stars: Array.from({ length: 9 }, (_, i) => ({ id: i, top: r(0, 95), left: r(0, 96), size: r(8, 15), dur: r(2.5, 5), delay: r(0, 4) })),
      clouds: Array.from({ length: 3 }, (_, i) => ({ id: i, top: 6 + i * 26, size: 46 + i * 12, dur: 70 + i * 25, delay: -i * 30 })),
      flies: Array.from({ length: 2 }, (_, i) => ({ id: i, top: r(15, 80), left: r(5, 85), dur: r(6, 10), delay: -r(0, 6) })),
    }),
    [],
  );
  return (
    <div className="floating-bg pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:strict]" aria-hidden="true">
      {clouds.map((c) => (
        <span key={c.id} className="drift absolute opacity-80" style={{ top: `${c.top}%`, fontSize: c.size, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }}>☁️</span>
      ))}
      {stars.map((s) => (
        <span key={s.id} className="twinkle absolute" style={{ top: `${s.top}%`, left: `${s.left}%`, fontSize: s.size, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}>✨</span>
      ))}
      {flies.map((f) => (
        <span key={f.id} className="flutter absolute text-2xl" style={{ top: `${f.top}%`, left: `${f.left}%`, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s` }}>🦋</span>
      ))}
      {hearts.map((h) => (
        <span key={h.id} className="rise absolute -bottom-10" style={{ left: `${h.left}%`, fontSize: h.size, animationDuration: `${h.dur}s`, animationDelay: `${h.delay}s` }}>{h.e}</span>
      ))}
    </div>
  );
}