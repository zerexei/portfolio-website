import { useState } from "react";
import { Dialog } from "../common/Dialog";
import type { Screenshot } from "../../data/projects";

export function Gallery({ images, title }: { images: Screenshot[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const move = (delta: number) =>
    setIndex(i => i === null ? null : (i + delta + images.length) % images.length);

  return (
    <>
      <div className="flex gap-3 overflow-x-auto py-2">
        {images.map(({ thumbnail, caption }, i) => (
          <button key={thumbnail} onClick={() => setIndex(i)}
            className="w-44 shrink-0 text-left rounded-lg border border-border overflow-hidden hover:border-primary focus-visible:outline-offset-[-3px]">
            <img src={thumbnail} alt="" loading="lazy" className="w-full aspect-video object-cover object-top" />
            <span className="block truncate p-2 text-xs">{caption}</span>
          </button>
        ))}
      </div>
      {index !== null && (
        <Dialog title={title} onDismiss={() => setIndex(null)} onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
          <div className="flex justify-between items-center gap-3">
            <p aria-live="polite">{index + 1} / {images.length} · {images[index].caption}</p>
            <button className="button button-secondary" onClick={() => setIndex(null)}>Close</button>
          </div>
          <img src={images[index].thumbnail} alt={images[index].caption} className="max-h-[65vh] mx-auto object-contain" />
          <div className="flex flex-wrap justify-between gap-2">
            <button className="button button-secondary" onClick={() => move(-1)}>Previous</button>
            <a className="button button-ghost" href={images[index].thumbnail} target="_blank" rel="noopener noreferrer">Full size</a>
            <button className="button button-secondary" onClick={() => move(1)}>Next</button>
          </div>
        </Dialog>
      )}
    </>
  );
}
