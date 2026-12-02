import { useState, type KeyboardEvent } from "react";
import { ChevronIcon } from "./Icons";

export function Gallery({ images, title }: { images: readonly string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  return (
    <section aria-roledescription="carousel" aria-label={`${title} screenshots`} onKeyDown={onKeyDown}>
      <div className="relative overflow-hidden rounded-sm bg-surface ring-1 ring-pipe/50">
        <img
          key={images[index]}
          src={images[index]}
          alt={`${title}, screenshot ${index + 1} of ${count}`}
          className="gallery-img aspect-[16/10] max-h-[72vh] w-full object-contain p-4 sm:p-8"
        />
        {count > 1 && (
          <>
            <GalleryButton side="left" onClick={() => go(-1)} label="Previous screenshot" />
            <GalleryButton side="right" onClick={() => go(1)} label="Next screenshot" />
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-4 flex items-center gap-4">
          <p aria-live="polite" className="shrink-0 text-sm text-steel tabular-nums">
            {index + 1} of {count}
          </p>
          <ul className="flex gap-2 overflow-x-auto p-1">
            {images.map((src, i) => (
              <li key={src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-current={i === index}
                  className={`block h-14 w-20 overflow-hidden rounded-[2px] bg-surface ring-1 transition ${
                    i === index ? "ring-2 ring-signal" : "opacity-70 ring-pipe/60 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" loading="lazy" className="size-full object-contain p-1" />
                  <span className="sr-only">Show screenshot {i + 1}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

interface GalleryButtonProps {
  side: "left" | "right";
  onClick: () => void;
  label: string;
}

function GalleryButton({ side, onClick, label }: GalleryButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink/80 text-paper transition hover:bg-ink ${
        side === "left" ? "left-3" : "right-3"
      }`}
    >
      <ChevronIcon direction={side} className="size-5" />
      <span className="sr-only">{label}</span>
    </button>
  );
}
