import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Teddy from '../components/Teddy.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { PhotoImg } from '../components/Polaroid.jsx';
import Reveal from '../animations/Reveal.jsx';
import HeartBurst from '../animations/HeartBurst.jsx';
import { photos, hugMessage, loveMessage } from '../data/content.js';

export default function Hug() {
  const [mode, setMode] = useState('open');
  const [burst, setBurst] = useState(0);
  const [msg, setMsg] = useState(null);
  const [kiss, setKiss] = useState(0);

  const hug = (extra) => {
    setMode('hug');
    setBurst((b) => b + 1);
    setMsg({ id: Date.now(), text: extra ? loveMessage : hugMessage });
    setTimeout(() => setMode('open'), 3200);
  };
  const sendKiss = () => { setKiss((k) => k + 1); setBurst((b) => b + 1); };

  return (
    <section id="hug" className="relative z-10 mx-auto max-w-md px-5 py-14 text-center lg:max-w-4xl">
      <SectionTitle emoji="🧸" title="Need a hug, baby?" sub="Tap, and I’ll send one right over." />
      <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-12">
      <Reveal className="flex flex-col items-center">
        <div className="rounded-full bg-white/60 p-4 shadow-puff"><Teddy size={210} mode={mode} /></div>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button onClick={() => hug(false)} className="btn bg-rose text-white">Yes, give me a hug!</button>
          <button onClick={() => hug(true)} className="btn bg-white text-berry">I need extra love!</button>
        </div>
        <div className="min-h-[7.5rem] w-full">
          <AnimatePresence mode="wait">
            {msg && (
              <motion.p key={msg.id} initial={{ opacity: 0, y: 14, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="puffy mt-5 p-5 font-hand text-2xl leading-snug">
                {msg.text}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </Reveal>

      <Reveal className="mt-8 flex flex-col items-center lg:mt-10">
        <div className="relative h-36 w-36">
          <div className="h-full w-full overflow-hidden rounded-full border-4 border-white shadow-puff"><PhotoImg photo={{ ...photos.her, pos: '50% 22%' }} /></div>
          <AnimatePresence>
            {kiss > 0 && (
              <motion.span key={kiss} className="absolute left-1/2 top-[8%] -ml-5 text-4xl" initial={{ y: -70, opacity: 0, scale: 1.8 }} animate={{ y: 0, opacity: [0, 1, 1, 0], scale: [1.8, 1, 1.15, 1] }} transition={{ duration: 2.2, times: [0, 0.35, 0.7, 1] }} aria-hidden="true">💋</motion.span>
            )}
          </AnimatePresence>
        </div>
        <button onClick={sendKiss} className="btn mt-5 bg-white text-berry">Send a forehead kiss 😘</button>
        <p className="mt-3 min-h-[1.75rem] font-hand text-2xl text-rose">{kiss > 0 && 'Mwah! Forehead kiss delivered, jaan. 💞'}</p>
      </Reveal>
      </div>
      <HeartBurst burstKey={burst} />
    </section>
  );
}