import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">This page doesn&apos;t exist</h1>
      <p className="mt-3 text-muted">But your next website could. Let&apos;s get you back on track.</p>
      <Link href="/" className="mt-8 rounded-full bg-foreground px-6 py-3 font-medium text-background">
        Back home
      </Link>
    </section>
  );
}
