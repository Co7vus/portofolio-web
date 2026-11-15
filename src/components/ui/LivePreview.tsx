"use client";

import { useEffect, useRef, useState } from "react";

const VIEWPORT_W = 1280; // render the site at desktop width, then scale it down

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
export function LivePreview({ url, title }: { url: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / VIEWPORT_W));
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
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden bg-card">
      <div aria-hidden className="absolute inset-0 animate-pulse bg-gradient-to-br from-border to-card" />
      {visible && scale > 0 && (
        <iframe
          src={url}
          title={`Live preview of ${title}`}
          tabIndex={-1}
          aria-hidden
          sandbox="allow-scripts allow-same-origin"
          className="pointer-events-none relative origin-top-left border-0"
          style={{
            width: VIEWPORT_W,
            height: `${100 / scale}%`,
            transform: `scale(${scale})`,
          }}
        />
      )}
    </div>
  );
}
