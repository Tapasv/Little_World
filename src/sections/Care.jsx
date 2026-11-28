import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../animations/Reveal.jsx';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { notes } from '../data/content.js';

const colors = ['#ffe3ee', '#fff4b8', '#d9ecff', '#e8defe', '#d6f3e4', '#ffe1c9', '#ffd1e0'];

export default function Care() {
  const [done, setDone] = useLocalStorage('universe:notes', []);
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  return (
    <section id="care" className="relative z-10 mx-auto max-w-2xl px-4 py-14 lg:max-w-5xl">
      <SectionTitle emoji="🎀" title="A little care package for my baby" sub="Tap a note when you’ve done it. I’m proud of you each time, jaan." />
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-7">
        {notes.map((n, i) => (
          <Reveal key={n.t} delay={(i % 2) * 0.08}>
            <motion.button onClick={() => toggle(i)} aria-pressed={done.includes(i)} whileHover={{ rotate: 0, scale: 1.05 }} whileTap={{ scale: 0.95 }} animate={{ rotate: i % 2 ? 3 : -3 }} className="relative flex aspect-square w-full flex-col items-center justify-center rounded-md p-3 text-center shadow-[0_10px_20px_-8px_rgba(109,63,94,.4)]" style={{ background: colors[i] }}>
              <span className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rotate-2 bg-white/60" aria-hidden="true" />
              <span className="text-4xl" aria-hidden="true">{n.e}</span>
              <span className={`mt-2 font-hand text-2xl leading-tight ${done.includes(i) ? 'line-through opacity-60' : ''}`}>{n.t}</span>
              {done.includes(i) && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute bottom-2 right-2 text-2xl" aria-hidden="true">💗</motion.span>}
            </motion.button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}