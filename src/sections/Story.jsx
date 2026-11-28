import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Polaroid from '../components/Polaroid.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../animations/Reveal.jsx';
import { photos } from '../data/content.js';

const sparkles = [
  { e: '💗', c: 'left-[4%] top-[8%]' }, { e: '✨', c: 'right-[6%] top-[2%]' }, { e: '🌸', c: 'left-[44%] top-[-2%]' },
  { e: '💕', c: 'right-[3%] bottom-[10%]' }, { e: '🦋', c: 'left-[2%] bottom-[6%]' }, { e: '✨', c: 'left-[48%] bottom-[0%]' },
];

export default function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [34, -34]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-22, 44]);
  return (
    <section id="story" className="relative z-10 mx-auto max-w-2xl px-4 py-14 lg:max-w-4xl">
      <SectionTitle emoji="📸" title="Our little love story" sub="Two treasured memories, one very full heart." />
      <div ref={ref} className="relative">
        {sparkles.map((s, i) => (
          <span key={i} className={`bob absolute z-20 text-xl ${s.c}`} style={{ animationDuration: `${3 + i * 0.4}s` }} aria-hidden="true">{s.e}</span>
        ))}
        <div className="absolute inset-x-[14%] top-[42%] border-t-2 border-dashed border-rose/60" aria-hidden="true" />
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1 md:gap-6">
          <motion.div style={{ y: y1 }} className="flex justify-end">
            <Polaroid photo={photos.him} caption="The boy who is completely obsessed with her ❤️" rotate={-4} className="w-full max-w-[10.5rem] md:max-w-[15rem] lg:max-w-[17rem]" />
          </motion.div>
          <div className="beat relative z-10 grid h-12 w-12 md:h-16 md:w-16 place-items-center rounded-full bg-white shadow-puff" aria-label="A beating heart connecting us">
            <span className="text-2xl md:text-4xl">💖</span>
          </div>
          <motion.div style={{ y: y2 }}>
            <Polaroid photo={photos.her} caption="The girl who owns his heart 🎀" rotate={4} className="w-full max-w-[11.5rem] md:max-w-[17rem] lg:max-w-[19rem]" />
          </motion.div>
        </div>
      </div>
      <Reveal className="mt-16 text-center">
        <p className="font-hand text-4xl text-berry lg:text-5xl">Two people, one little universe. 🌙</p>
      </Reveal>
    </section>
  );
}
