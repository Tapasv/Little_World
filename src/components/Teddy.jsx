import { motion } from 'framer-motion';

// mode: 'idle' | 'open' (arms wide) | 'hug' (arms wrapped round the heart)
const ARM = { idle: [10, -10], open: [52, -52], hug: [-58, 58] };

export default function Teddy({ size = 180, mode = 'idle' }) {
  const [l, rt] = ARM[mode];
  const fur = '#efc59d';
  const light = '#fde8d4';
  const ink = '#5b3a4a';
  const arm = { originX: 0.5, originY: 0.1 };
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label="A cute teddy bear" className={mode === 'hug' ? 'hugpop' : 'bob'}>
      <circle cx="60" cy="42" r="19" fill={fur} /><circle cx="60" cy="42" r="10" fill="#f9c6d4" />
      <circle cx="140" cy="42" r="19" fill={fur} /><circle cx="140" cy="42" r="10" fill="#f9c6d4" />
      <ellipse cx="100" cy="150" rx="47" ry="41" fill={fur} />
      <ellipse cx="100" cy="156" rx="28" ry="26" fill={light} />
      <ellipse cx="68" cy="188" rx="19" ry="11" fill={fur} /><ellipse cx="132" cy="188" rx="19" ry="11" fill={fur} />
      <motion.g style={arm} animate={{ rotate: l }} transition={{ type: 'spring', stiffness: 90, damping: 12 }}>
        <ellipse cx="55" cy="147" rx="13" ry="27" fill={fur} />
      </motion.g>
      <motion.g style={arm} animate={{ rotate: rt }} transition={{ type: 'spring', stiffness: 90, damping: 12 }}>
        <ellipse cx="145" cy="147" rx="13" ry="27" fill={fur} />
      </motion.g>
      <circle cx="100" cy="80" r="43" fill={fur} />
      <ellipse cx="100" cy="97" rx="19" ry="15" fill={light} />
      <circle cx="84" cy="76" r="4.5" fill={ink} /><circle cx="116" cy="76" r="4.5" fill={ink} />
      <circle cx="85.5" cy="74.5" r="1.4" fill="#fff" /><circle cx="117.5" cy="74.5" r="1.4" fill="#fff" />
      <ellipse cx="100" cy="91" rx="5.5" ry="3.8" fill={ink} />
      <path d="M93 99 Q100 106 107 99" stroke={ink} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="71" cy="92" r="7" fill="#ff9db9" opacity=".55" /><circle cx="129" cy="92" r="7" fill="#ff9db9" opacity=".55" />
      <g transform="translate(128 46) rotate(18)">
        <ellipse cx="-9" cy="0" rx="10" ry="7" fill="#ff7fa5" /><ellipse cx="9" cy="0" rx="10" ry="7" fill="#ff7fa5" /><circle r="4.5" fill="#ff5e8e" />
      </g>
      <path d="M100 176 C74 156 78 134 100 146 C122 134 126 156 100 176Z" fill="#ff6b95" className="beat" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
    </svg>
  );
}
