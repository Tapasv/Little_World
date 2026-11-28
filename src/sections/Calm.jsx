import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle.jsx';
import HeartGlow from '../components/HeartGlow.jsx';
import Overlay from '../components/Overlay.jsx';
import Reveal from '../animations/Reveal.jsx';
import useBreath from '../hooks/useBreath.js';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { reassurance, moods } from '../data/content.js';

const tints = ['bg-blush', 'bg-lav', 'bg-sky', 'bg-[#fff0d6]'];

function Peaceful({ open, onClose }) {
  const breath = useBreath(open);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!open) return undefined;
    const t = setInterval(() => setI((p) => (p + 1) % reassurance.length), 7000);
    return () => clearInterval(t);
  }, [open]);
  return (
    <Overlay open={open} onClose={onClose} className="bg-gradient-to-b from-[#e6dcff] via-[#f5e3ff] to-[#d8ecff]">
      <div className="flex min-h-full flex-col items-center justify-center gap-8 px-6 py-10 text-center">
        <HeartGlow breath={breath} size={170} />
        <p className="font-hand text-4xl text-berry" aria-live="polite">{breath.label}…</p>
        <div className="h-28 max-w-xs">
          <AnimatePresence mode="wait">
            <motion.p key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4 }} className="font-hand text-3xl leading-snug text-berry">
              {reassurance[i]}
            </motion.p>
          </AnimatePresence>
        </div>
        <button onClick={onClose} className="btn bg-white/90 text-berry">Back to our little world</button>
      </div>
    </Overlay>
  );
}

export default function Calm() {
  const [open, setOpen] = useState(false);
  const breath = useBreath(!open);
  const [mood, setMood] = useLocalStorage('universe:mood', null);
  const current = moods.find((m) => m.id === mood);
  return (
    <section id="calm" className="relative z-10 mx-auto max-w-2xl px-5 py-14 lg:max-w-5xl">
      <SectionTitle emoji="🦋" title="When your mind gets too loud" sub="A soft place to land. Not a treatment, just a hug in breathing form." />
      <Reveal className="mb-10 flex flex-col items-center gap-4">
        <div className="grid h-52 place-items-center"><HeartGlow breath={breath} size={120} /></div>
        <p className="font-hand text-3xl">{breath.label}…</p>
        <button onClick={() => setOpen(true)} className="btn bg-gradient-to-r from-[#b9a4ff] to-rose text-white">My thoughts are bothering me.</button>
      </Reveal>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {reassurance.map((t, i) => (
          <Reveal key={t} delay={(i % 2) * 0.08}>
            <motion.p whileHover={{ y: -4 }} className={`${tints[i % 4]} rounded-3xl p-4 text-center font-hand text-2xl leading-snug shadow-puff`}>{t}</motion.p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10 text-center">
        <p className="font-hand text-3xl">How’s your heart today?</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {moods.map((m) => (
            <button key={m.id} onClick={() => setMood(m.id)} aria-pressed={mood === m.id} className={`rounded-full px-4 py-2 font-bold shadow-puff transition ${mood === m.id ? 'bg-rose text-white' : 'bg-white'}`}>{m.e} {m.label}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          {current && <motion.p key={current.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="puffy mx-auto mt-4 max-w-sm p-4 font-hand text-2xl">{current.msg}</motion.p>}
        </AnimatePresence>
      </Reveal>
      <Peaceful open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
