import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle.jsx';
import Overlay from '../components/Overlay.jsx';
import { PhotoImg } from '../components/Polaroid.jsx';
import Reveal from '../animations/Reveal.jsx';
import HeartBurst from '../animations/HeartBurst.jsx';
import HeartRain from '../animations/HeartRain.jsx';
import { photos, secret, secretEnd } from '../data/content.js';

function Gift({ opened, onOpen }) {
  return (
    <motion.button onClick={onOpen} aria-label="Open the gift" whileTap={{ scale: 0.92 }}>
      <svg viewBox="0 0 160 160" width="190" height="190" className={opened ? undefined : 'wiggle'}>
        <rect x="26" y="78" width="108" height="72" rx="8" fill="#ff8fb1" />
        <rect x="70" y="78" width="20" height="72" fill="#fff" opacity=".9" />
        <motion.g animate={opened ? { y: -46, rotate: -18 } : { y: 0, rotate: 0 }} style={{ originX: 0.2, originY: 1 }} transition={{ type: 'spring', stiffness: 70, damping: 10 }}>
          <rect x="20" y="56" width="120" height="26" rx="8" fill="#ff6b95" />
          <rect x="70" y="56" width="20" height="26" fill="#fff" opacity=".9" />
          <ellipse cx="62" cy="50" rx="16" ry="10" fill="#fff" /><ellipse cx="98" cy="50" rx="16" ry="10" fill="#fff" /><circle cx="80" cy="54" r="7" fill="#ffd1e0" />
        </motion.g>
      </svg>
    </motion.button>
  );
}

function Stars() {
  const stars = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ id: i, t: Math.random() * 100, l: Math.random() * 100, s: 2 + Math.random() * 4, d: 2 + Math.random() * 4 })), []);
  return (
    <div className="pointer-events-none fixed inset-0" aria-hidden="true">
      {stars.map((s) => <span key={s.id} className="twinkle absolute rounded-full bg-white" style={{ top: `${s.t}%`, left: `${s.l}%`, width: s.s, height: s.s, animationDuration: `${s.d}s` }} />)}
    </div>
  );
}

const ring = 'h-28 w-28 lg:h-36 lg:w-36 overflow-hidden rounded-full border-4 border-[#ffd1e0] shadow-[0_0_28px_rgba(255,160,200,.7)]';

export default function Secret() {
  const [stage, setStage] = useState('closed');
  const [burst, setBurst] = useState(0);
  const open = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    setBurst((b) => b + 1);
    setTimeout(() => setStage('open'), 1700);
  };
  return (
    <section id="secret" className="relative z-10 mx-auto max-w-md px-5 py-14 text-center">
      <SectionTitle emoji="🎁" title="Our special secret surprise" sub="One last thing, just for you. Tap the gift." />
      <Reveal className="flex justify-center"><Gift opened={stage !== 'closed'} onOpen={open} /></Reveal>
      <HeartBurst burstKey={burst} emojis={['💖', '🌷', '🌸', '💗', '🌹', '✨']} count={26} />
      <Overlay open={stage === 'open'} onClose={() => setStage('closed')} className="bg-gradient-to-b from-[#2a1745] via-[#5a2a6e] to-[#a0467a] text-white">
        <div className="relative min-h-full">
          <Stars />
          <HeartRain count={20} fixed />
          <div className="relative z-10 mx-auto flex max-w-md flex-col items-center px-6 py-12 lg:max-w-2xl text-center">
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2 }} className="flex items-center gap-2 rounded-[2.5rem] bg-white/10 p-4">
              <div className={ring}><PhotoImg photo={photos.him} /></div>
              <span className="beat text-3xl" aria-hidden="true">💖</span>
              <div className={ring}><PhotoImg photo={{ ...photos.her, pos: '50% 22%' }} /></div>
            </motion.div>
            <div className="mt-8 space-y-5">
              {secret.map((p, i) => (
                <motion.p key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 + i * 1.3, duration: 1 }} className={`whitespace-pre-line font-hand leading-snug ${i === secret.length - 1 ? 'text-4xl text-[#ffd1e0]' : 'text-[1.7rem] lg:text-[2.1rem]'}`}>{p}</motion.p>
              ))}
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 + secret.length * 1.3 + 0.6, duration: 1.4 }} className="pt-4 font-hand text-3xl">{secretEnd}</motion.p>
            </div>
            <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} onClick={() => setStage('closed')} className="btn mt-10 bg-white/90 text-berry">Back to our little world</motion.button>
          </div>
        </div>
      </Overlay>
    </section>
  );
}