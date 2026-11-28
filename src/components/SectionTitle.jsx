import Reveal from '../animations/Reveal.jsx';

export default function SectionTitle({ emoji, title, sub }) {
  return (
    <Reveal className="mb-8 text-center">
      <div className="text-4xl" aria-hidden="true">{emoji}</div>
      <h2 className="font-hand text-4xl font-bold text-berry sm:text-5xl">{title}</h2>
      {sub && <p className="mx-auto mt-1 max-w-xs text-sm font-semibold text-berry/70">{sub}</p>}
    </Reveal>
  );
}
