import { useEffect, useState } from 'react';
import { Camera, Heart, Cloud, Mail, Sparkles, StickyNote, Gift } from 'lucide-react';

const items = [
  { id: 'story', icon: Camera, label: 'Our story' },
  { id: 'hug', icon: Heart, label: 'A hug' },
  { id: 'calm', icon: Cloud, label: 'Quiet mind' },
  { id: 'letters', icon: Mail, label: 'Letters' },
  { id: 'reasons', icon: Sparkles, label: 'Reasons' },
  { id: 'care', icon: StickyNote, label: 'Care notes' },
  { id: 'secret', icon: Gift, label: 'Secret gift' },
];

export default function Nav() {
  const [active, setActive] = useState('story');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    items.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="app-nav fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 gap-0.5 rounded-full bg-white/90 px-2 py-1.5 shadow-puff" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
      {items.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          aria-label={label}
          aria-current={active === id ? 'true' : undefined}
          title={label}
          onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className={`flex items-center gap-1.5 rounded-full p-2.5 transition active:scale-90 lg:px-3.5 ${active === id ? 'bg-rose text-white' : 'text-rose hover:bg-blush'}`}
        >
          <Icon size={20} />
          <span className="hidden whitespace-nowrap text-sm font-bold lg:inline">{label}</span>
        </button>
      ))}
    </nav>
  );
}