import { motion } from 'framer-motion';
import Teddy from './Teddy.jsx';

export default function Loader() {
  return (
    <motion.div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-3" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <Teddy size={130} />
      <p className="font-hand text-3xl text-berry">Making something cute for you…</p>
      <div className="flex gap-2" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className="bob" style={{ animationDuration: '0.9s', animationDelay: `${i * 0.15}s` }}>💗</span>
        ))}
      </div>
    </motion.div>
  );
}
