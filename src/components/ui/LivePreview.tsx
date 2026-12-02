"use client";

import { useEffect, useRef, useState } from "react";

const DESKTOP_W = 1280; // render the site at desktop width, then scale it down

/**
 * Live, non-interactive preview of a real website: an iframe rendered at
 * desktop width and scaled to fit its container.
 *
 * - Lazy: the iframe is only mounted once the preview is near the viewport
 *   (our own IntersectionObserver, not `loading="lazy"`, which is unreliable
 *   for iframes that start hidden).
 * - Visibility never depends on the iframe's `load` event (which may not
 *   reach React). The shimmer sits *behind* the iframe and is covered as soon
 *   as the site paints.
 */
export function LivePreview({
  url,
  title,
  viewportWidth = DESKTOP_W,
}: {
  url: string;
  title: string;
  /** Width the site is rendered at before scaling: 1280 = desktop, 390 = phone. */
  viewportWidth?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / viewportWidth));
    ro.observe(el);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [viewportWidth]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden bg-card">
      <div aria-hidden className="absolute inset-0 animate-pulse bg-gradient-to-br from-border to-card" />
      {visible && scale > 0 && (
        <iframe
          src={url}
          title={`Live preview of ${title}${viewportWidth < 600 ? " on a phone" : ""}`}
          tabIndex={-1}
          aria-hidden
          sandbox="allow-scripts allow-same-origin"
          className="pointer-events-none relative origin-top-left border-0"
          style={{
            width: viewportWidth,
            height: `${100 / scale}%`,
            transform: `scale(${scale})`,
          }}
        />
      )}
    </div>
  );
}
