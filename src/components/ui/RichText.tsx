import { cn } from "@/lib/utils";

/**
 * Renders copy from the data files. Wrap a phrase in ==double equals== to give
 * it the lavender hand-drawn underline, e.g. "I build ==fast websites== for…".
 */
export function RichText({ text, className, as: Tag = "p" }: { text: string; className?: string; as?: "p" | "span" }) {
  const parts = text.split(/==(.+?)==/g);
  return (
    <Tag className={cn(className)}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="marked">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </Tag>
  );
}
