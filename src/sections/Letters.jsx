import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle.jsx';
import Overlay from '../components/Overlay.jsx';
import Reveal from '../animations/Reveal.jsx';
import HeartRain from '../animations/HeartRain.jsx';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { letters } from '../data/content.js';

function LetterModal({ letter, onClose }) {
  return (
    <Overlay open={!!letter} onClose={onClose} className="bg-[#6d3f5e]/70">
      {letter && (
        <div className="relative flex min-h-full items-start justify-center px-4 py-10" onClick={onClose}>
          <HeartRain count={12} fixed />
          <div className="relative w-full max-w-sm lg:max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="relative mx-auto h-36 w-60 rounded-xl shadow-puff" style={{ background: letter.color, perspective: 600 }}>
              <motion.div className="absolute inset-x-0 top-0 h-24 rounded-t-xl" style={{ originY: 0, background: 'rgba(255,255,255,.55)', clipPath: 'polygon(0 0,100% 0,50% 100%)' }} initial={{ rotateX: 0 }} animate={{ rotateX: 180 }} transition={{ duration: 0.7, delay: 0.25 }} />
              <span className="absolute left-1/2 top-[3.6rem] -translate-x-1/2 text-3xl" aria-hidden="true">💌</span>
            </div>
            <motion.article className="relative -mt-20 rounded-3xl bg-[#fffdf7] p-6 shadow-puff" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1, duration: 0.8 }}>
              <h3 className="mb-3 font-hand text-3xl font-bold text-rose">{letter.label}</h3>
              <p className="font-hand text-[1.55rem] leading-snug lg:text-[1.8rem]">{letter.text}</p>
              <p className="mt-4 text-right font-hand text-2xl text-rose">Always yours, jaan 🧸</p>
              <button onClick={onClose} className="btn mt-4 w-full bg-rose text-white">Close letter</button>
            </motion.article>
          </div>
        </div>
      )}
    </Overlay>
  );
}

export default function Letters() {
  const [open, setOpen] = useState(null);
  const [seen, setSeen] = useLocalStorage('universe:letters', []);
  const choose = (l) => { setOpen(l); if (!seen.includes(l.id)) setSeen([...seen, l.id]); };
  return (
    <section id="letters" className="relative z-10 mx-auto max-w-2xl px-4 py-14 lg:max-w-5xl">
      <SectionTitle emoji="💌" title="Open when you miss me" sub="Eight little letters, one for every kind of day." />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-5">
        {letters.map((l, i) => (
          <Reveal key={l.id} delay={(i % 2) * 0.08}>
            <motion.button whileHover={{ y: -5, rotate: i % 2 ? 2 : -2 }} whileTap={{ scale: 0.95 }} onClick={() => choose(l)} className="relative flex aspect-[4/3] w-full flex-col items-center justify-end overflow-hidden rounded-2xl p-2 text-center shadow-puff" style={{ background: l.color }} aria-label={l.label}>
              <span className="absolute inset-x-0 top-0 h-1/2 bg-white/45" style={{ clipPath: 'polygon(0 0,100% 0,50% 100%)' }} aria-hidden="true" />
              <span className="absolute left-1/2 top-[22%] -translate-x-1/2 text-xl" aria-hidden="true">{seen.includes(l.id) ? '💖' : '💗'}</span>
              <span className="relative text-[0.8rem] font-bold lg:text-[0.9rem] leading-tight">{l.label}</span>
            </motion.button>
          </Reveal>
        ))}
      </div>
      <LetterModal letter={open} onClose={() => setOpen(null)} />
    </section>
  );
}