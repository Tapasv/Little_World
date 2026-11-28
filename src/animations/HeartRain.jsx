import { useMemo } from 'react';

const E = ['💖', '💗', '🌸', '✨', '💕', '🌷'];

// Gentle falling hearts, contained in the nearest positioned parent.
export default function HeartRain({ count = 16, fixed = false }) {
  const items = useMemo(
    () => Array.from({ length: count }, (_, i) => ({ id: i, left: Math.random() * 100, size: 14 + Math.random() * 16, delay: Math.random() * 6, dur: 7 + Math.random() * 6, e: E[i % E.length] })),
    [count],
  );
  return (
    <div className={`pointer-events-none ${fixed ? 'fixed' : 'absolute'} inset-0 overflow-hidden`} aria-hidden="true">
      {items.map((i) => (
        <span key={i.id} className="fall absolute top-0" style={{ left: `${i.left}%`, fontSize: i.size, animationDelay: `${i.delay}s`, animationDuration: `${i.dur}s` }}>{i.e}</span>
      ))}
    </div>
  );
}