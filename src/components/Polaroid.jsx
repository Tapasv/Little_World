// Original photo, never stretched: object-fit cover + a uniform zoom for framing only.
export function PhotoImg({ photo }) {
  return (
    <img
      src={import.meta.env.BASE_URL + photo.src}
      alt={photo.alt}
      draggable={false}
      decoding="async"
      className="h-full w-full object-cover"
      style={{ objectPosition: photo.pos, transform: `scale(${photo.zoom || 1})`, transformOrigin: photo.pos }}
    />
  );
}

// The swing is a CSS animation (runs on the GPU), hover scale is a CSS transition.
export default function Polaroid({ photo, caption, rotate = 0, className = '', style }) {
  return (
    <div className={`swing ${className}`} style={{ '--r': `${rotate}deg`, ...style }}>
      <figure className="relative m-0 rounded-md bg-white p-2 pb-3 shadow-[0_14px_30px_-10px_rgba(109,63,94,.45)] transition-transform duration-300 hover:scale-[1.06]">
        <span className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-3 rounded-sm bg-rose/50" aria-hidden="true" />
        <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-blush">
          <PhotoImg photo={photo} />
        </div>
        {caption && <figcaption className="mt-2 px-1 text-center font-hand text-xl leading-tight text-berry">{caption}</figcaption>}
      </figure>
    </div>
  );
}
