import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../animations/Reveal.jsx';
import HeartBurst from '../animations/HeartBurst.jsx';
import { reasons, reasonEmojis } from '../data/content.js';

const faces = ['bg-blush', 'bg-lav', 'bg-sky', 'bg-[#fff0d6]'];

function FlipCard({ text, emoji, tint, flipped, onFlip }) {
  return (
    <button onClick={onFlip} aria-label={flipped ? text : 'Reveal a reason'} className="h-36 w-full lg:h-44" style={{ perspective: 800 }}>
      <motion.div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }} animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.7, type: 'spring', stiffness: 80, damping: 14 }}>
        <div className={`backface absolute inset-0 grid place-items-center rounded-3xl ${tint} shadow-puff`}>
          <div><div className="text-4xl">{emoji}</div><p className="font-hand text-xl">tap me</p></div>
        </div>
        <div className="backface absolute inset-0 grid place-items-center rounded-3xl bg-white p-3 shadow-puff" style={{ transform: 'rotateY(180deg)' }}>
          <p className="font-hand text-[1.4rem] leading-tight">{text} 💕</p>
        </div>
      </motion.div>
    </button>
  );
}

export default function Reasons() {
  const [flipped, setFlipped] = useState([]);
  const [random, setRandom] = useState(null);
  const [burst, setBurst] = useState(0);
  const toggle = (i) => setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));
  const surprise = () => {
    let i = Math.floor(Math.random() * reasons.length);
    if (random && i === random.i) i = (i + 1) % reasons.length;
    setRandom({ i, k: Date.now() });
    setBurst((b) => b + 1);
  };
  return (
    <section id="reasons" className="relative z-10 mx-auto max-w-2xl px-4 py-14 lg:max-w-5xl">
      <SectionTitle emoji="🌷" title="Why you’re my favourite girl" sub="Tap a card. There are many more where these came from." />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-5">
        {reasons.map((t, i) => (
          <Reveal key={t} delay={(i % 2) * 0.07}>
            <FlipCard text={t} emoji={reasonEmojis[i]} tint={faces[i % 4]} flipped={flipped.includes(i)} onFlip={() => toggle(i)} />
          </Reveal>
        ))}
      </div>
      <div className="mt-8 text-center">
        <button onClick={surprise} className="btn bg-gradient-to-r from-rose to-[#c9a7ff] text-white">Surprise me 🎁</button>
        <div className="min-h-[6rem]">
          <AnimatePresence mode="wait">
            {random && (
              <motion.p key={random.k} initial={{ opacity: 0, scale: 0.8, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0 }} className="puffy mx-auto mt-5 max-w-sm p-5 font-hand text-3xl">
                {reasons[random.i]} 💖
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
      <HeartBurst burstKey={burst} count={18} />
    </section>
  );
}
