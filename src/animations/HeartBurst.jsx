import { useMemo } from 'react';
import { createPortal } from 'react-dom';

const DEFAULT = ['💖', '💗', '💕', '🌸', '✨'];

// Change `burstKey` (a counter) to fire a new burst. 0 = nothing.
// Runs on pure CSS transforms so it stays smooth even on slower phones.
export default function HeartBurst({ burstKey, emojis = DEFAULT, count = 22 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const a = Math.random() * Math.PI * 2;
        const d = 110 + Math.random() * 230;
        return { id: i, x: Math.cos(a) * d, y: Math.sin(a) * d - 90, s: 18 + Math.random() * 20, r: (Math.random() - 0.5) * 140, e: emojis[i % emojis.length] };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burstKey, count],
  );
  if (!burstKey) return null;
  return createPortal(
    <div key={burstKey} className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {items.map((i) => (
        <span key={i.id} className="burst absolute left-1/2 top-1/2" style={{ fontSize: i.s, '--x': `${i.x}px`, '--y': `${i.y}px`, '--r': `${i.r}deg` }}>
          {i.e}
        </span>
      ))}
    </div>,
    document.body,
  );
}