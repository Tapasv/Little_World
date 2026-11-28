import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import FloatingBg from './animations/FloatingBg.jsx';
import Loader from './components/Loader.jsx';
import Nav from './components/Nav.jsx';
import Welcome from './sections/Welcome.jsx';
import Story from './sections/Story.jsx';
import Hug from './sections/Hug.jsx';
import Calm from './sections/Calm.jsx';
import Letters from './sections/Letters.jsx';
import Reasons from './sections/Reasons.jsx';
import Care from './sections/Care.jsx';
import Secret from './sections/Secret.jsx';
import { photos } from './data/content.js';

function preload(src) {
  return new Promise((res) => {
    const img = new Image();
    img.onload = img.onerror = () => res();
    img.src = import.meta.env.BASE_URL + src;
  });
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const wait = new Promise((r) => setTimeout(r, 1400));
    Promise.all([wait, preload(photos.him.src), preload(photos.her.src)]).then(() => setLoading(false));
  }, []);

  const enter = () => { window.scrollTo(0, 0); setEntered(true); };

  return (
    <MotionConfig reducedMotion="user">
      <FloatingBg />
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" />
        ) : !entered ? (
          <Welcome key="welcome" onEnter={enter} />
        ) : (
          <motion.div key="main" className="pad-bottom" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <header className="relative z-10 px-5 pt-10 text-center">
              <h1 className="font-hand text-5xl font-bold text-berry lg:text-7xl">Our Little Universe 🌙❤️</h1>
              <p className="font-semibold text-berry/75 lg:text-xl">A little place where you can always find my love.</p>
            </header>
            <Story />
            <Hug />
            <Calm />
            <Letters />
            <Reasons />
            <Care />
            <Secret />
            <footer className="relative z-10 pb-6 text-center font-hand text-2xl text-berry/70">Made with all my love, just for you, jaan 🎀</footer>
            <Nav />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}