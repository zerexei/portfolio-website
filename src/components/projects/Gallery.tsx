import { Maximize2 } from "lucide-react";
import { useState } from "react";
import { Dialog } from "../common/Dialog";
import type { Screenshot } from "../../data/projects";

interface GalleryProps {
  images: Screenshot[];
  title: string;
  cover?: boolean;
  preview?: string;
}

export function Gallery({ images, title, preview, cover = false }: GalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const move = (delta: number) =>
    setIndex(i => i === null ? null : (i + delta + images.length) % images.length);

  return (
    <>
      {preview ? (
        <button type="button" aria-label={`View ${title} screenshots`} aria-haspopup="dialog"
          onClick={() => setIndex(0)}
          className="w-20 cursor-zoom-in overflow-hidden rounded-md border border-border hover:border-primary focus-visible:outline-2 focus-visible:outline-primary sm:row-span-2 sm:w-40 sm:self-start">
          <img src={preview} alt="" width={340} height={212} loading="lazy" />
        </button>
      ) : cover ? (
        <button type="button" onClick={() => setIndex(0)} aria-label={`View ${title} screenshots`}
          className="group relative block w-full shrink-0 cursor-zoom-in border-b border-border focus-visible:outline-2 focus-visible:outline-primary focus-visible:-outline-offset-2">
          <img src={images[0].thumbnail} alt="" loading="lazy" className="w-full aspect-video object-cover object-top" />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-md border border-border bg-card px-2 py-1 text-xs font-medium group-hover:text-primary">
            <Maximize2 size={14} aria-hidden />
            {images.length > 1 ? `${images.length} images` : "Enlarge"}
          </span>
        </button>
      ) : (
        <div className="flex gap-3 overflow-x-auto py-2">
          {images.map(({ thumbnail, caption }, i) => (
            <button key={thumbnail} onClick={() => setIndex(i)}
              className="w-44 shrink-0 text-left rounded-lg border border-border overflow-hidden hover:border-primary focus-visible:outline-offset-[-3px]">
              <img src={thumbnail} alt="" loading="lazy" className="w-full aspect-video object-cover object-top" />
              <span className="block truncate p-2 text-xs">{caption}</span>
            </button>
          ))}
        </div>
      )}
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
            {images.length > 1 && <button className="button button-secondary" onClick={() => move(-1)}>Previous</button>}
            <a className="button button-ghost" href={images[index].thumbnail} target="_blank" rel="noopener noreferrer">Full size</a>
            {images.length > 1 && <button className="button button-secondary" onClick={() => move(1)}>Next</button>}
          </div>
        </Dialog>
      )}
    </>
  );
}
