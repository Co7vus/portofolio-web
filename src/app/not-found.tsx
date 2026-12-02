import Link from "next/link";
import { Arrow, Circled, Note, Sparkle } from "@/components/ui/doodles";
import { btnPrimary } from "@/lib/styles";

export default function NotFound() {
  return (
    <section className="band-paper grain">
      <div className="mx-auto flex min-h-[80vh] max-w-xl flex-col items-center justify-center px-5 pt-24 pb-16 text-center">
        <p className="display relative text-[9rem] leading-none sm:text-[12rem]">
          4<Circled className="text-doodle">0</Circled>4
          <Sparkle className="absolute top-2 -right-8 size-8 animate-twinkle" />
        </p>
        <h1 className="display mt-6 text-4xl sm:text-5xl">This page doesn&apos;t exist</h1>
        <p className="mt-4 text-muted">But your next website could. Let&apos;s get you back on track.</p>
        <div className="relative mt-10">
          <div aria-hidden className="absolute top-0 -left-40 hidden items-end gap-1 sm:flex">
            <Note rotate={-6}>this way!</Note>
            <Arrow className="w-12 rotate-12" delay={0.3} />
          </div>
          <Link href="/" className={btnPrimary}>
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}
