import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Screenshot } from "@/data/projects";
import { actionLink } from "../common/linkStyles";
import { Dialog } from "../common/Dialog";

interface ScreenshotViewerProps {
  title: string;
  images: Screenshot[];
  initialIndex: number;
  onClose: () => void;
}

const control = "button button-icon size-10 shrink-0";

export function ScreenshotViewer({ title, images, initialIndex, onClose }: ScreenshotViewerProps) {
  const [index, setIndex] = useState(initialIndex);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const current = images[index];
  const multiple = images.length > 1;

  function show(next: number) {
    setIndex((next + images.length) % images.length);
  }

  return (
    <Dialog title={title} onDismiss={onClose} onKeyDown={event => {
      if (!multiple || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      show(index + (event.key === "ArrowLeft" ? -1 : 1));
    }}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1 px-2 py-2 sm:gap-3 sm:px-6 sm:py-3">
        <p className="min-w-0 text-sm font-semibold tracking-tight sm:text-lg">{title}</p>
        <a href={current.thumbnail} target="_blank" rel="noopener noreferrer"
          className={`${actionLink} min-h-10`}>
          Open full size <ExternalLink size={15} aria-hidden />
          <span className="sr-only">in a new tab</span>
        </a>
        <div className="flex items-center justify-end gap-1 sm:gap-3">
          {multiple && (
            <span className="whitespace-nowrap text-xs tabular-nums text-neutral-foreground sm:text-sm">{index + 1} / {images.length}</span>
          )}
          <button className={control} aria-label="Close" title="Close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
      </div>
      <div className="h-[45svh] w-full border-y border-border bg-neutral md:h-[65svh]"
        onTouchStart={event => {
          const first = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: first.clientX, y: first.clientY } : null;
        }}
        onTouchEnd={event => {
          const start = touch.current;
          touch.current = null;
          if (!start || !multiple) return;
          const end = event.changedTouches[0];
          const dx = end.clientX - start.x;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(end.clientY - start.y)) {
            show(index + (dx < 0 ? 1 : -1));
          }
        }}>
        <img src={current.thumbnail} alt={current.caption} className="size-full object-contain" />
      </div>
      <div className="flex min-h-16 items-center gap-3 px-4 py-3 sm:gap-5 sm:px-6">
        <p className="flex-1 text-sm font-medium" aria-live="polite" aria-atomic="true">
          {multiple && <span className="sr-only">Image {index + 1} of {images.length}. </span>}
          {current.caption}
        </p>
        {multiple && (
          <div className="flex items-center gap-1 border-l border-border pl-2 sm:pl-4">
            <button className={control} aria-label="Previous image" onClick={() => show(index - 1)}>
              <ChevronLeft size={22} />
            </button>
            <button className={control} aria-label="Next image" onClick={() => show(index + 1)}>
              <ChevronRight size={22} />
            </button>
          </div>
        )}
      </div>
    </Dialog>
  );
}
