import { motion } from 'framer-motion';
import Polaroid from '../components/Polaroid.jsx';
import Teddy from '../components/Teddy.jsx';
import { photos } from '../data/content.js';

export default function Welcome({ onEnter }) {
  return (
    <motion.main
      className="relative z-10 mx-auto grid min-h-screen max-w-md grid-cols-1 content-center justify-items-center px-5 py-10 text-center lg:max-w-6xl lg:grid-cols-2 lg:gap-x-16 lg:gap-y-6 lg:justify-items-start lg:text-left"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.8 }}
    >
      <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
        <p className="font-hand text-2xl text-rose lg:text-3xl">Our Little Universe 🌙❤️</p>
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="font-hand text-5xl font-bold leading-tight text-berry sm:text-6xl lg:text-7xl">
          Heyyy, my pretty girl! 🎀
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-2 text-lg font-semibold lg:text-xl">
          Guess what? I made a little world just for you.
        </motion.p>
      </div>

      <div className="relative my-5 h-[19.5rem] w-full max-w-sm lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:my-0 lg:h-[34rem] lg:max-w-xl lg:justify-self-center">
        <Polaroid photo={photos.him} caption="Your boy 😌" rotate={-8} className="absolute left-0 top-12 w-[7.5rem] lg:top-24 lg:w-44" />
        <Polaroid photo={photos.her} caption="My favourite person ❤️" rotate={5} className="absolute right-1 top-0 w-44 lg:w-64" />
        <div className="absolute bottom-0 left-1/2 z-10 -translate-x-1/2 lg:scale-125"><Teddy size={112} /></div>
      </div>

      <div className="flex flex-col items-center lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start">
        <p className="max-w-xs font-semibold text-berry/85 lg:max-w-md lg:text-lg">
          You deserve all the happiness, love, hugs, and forehead kisses in this universe.
        </p>
        <div className="pulse-soft mt-6"><motion.button whileTap={{ scale: 0.94 }} onClick={onEnter} className="btn bg-gradient-to-r from-rose to-[#c9a7ff] px-8 text-lg text-white">
          Enter our little world ✨
        </motion.button></div>
      </div>
    </motion.main>
  );
}
