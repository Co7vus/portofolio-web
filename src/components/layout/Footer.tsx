import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/config/site";
import { signOff } from "@/data/content";
import { RuledStrip } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/primitives";
import { Arrow, Note, Orbit, Sparkle } from "@/components/ui/doodles";

/** The sign-off page of the "CV": Thank you + a handwritten letter. */
export function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { href: siteConfig.socials.github, label: "GitHub", Icon: GithubIcon },
    { href: siteConfig.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: siteConfig.socials.twitter, label: "X / Twitter", Icon: XIcon },
  ];

  return (
    <footer className="band-paper grain">
      <RuledStrip items={[<>Portfolio {year}</>, <>{siteConfig.brand}</>, <>{siteConfig.name}</>]} />

      <div className="mx-auto grid max-w-6xl gap-16 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-2">
        <Reveal>
          {/* Monogram badge with an orbit */}
          <div aria-hidden className="relative mb-8 size-24">
            <div className="band-ink grid size-full place-items-center rounded-full">
              <span className="display text-5xl">{siteConfig.brand.charAt(0)}</span>
            </div>
            <Orbit className="absolute top-6 -left-6 w-36 -rotate-12" delay={0.3} />
            <Sparkle className="absolute -top-2 -left-5 size-5 animate-twinkle" delay={0.6} />
          </div>

          <h2 className="display text-7xl sm:text-8xl">Thank you</h2>

          <p className="mt-8 text-sm font-medium">Get in touch:</p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="group mt-2 inline-flex items-center gap-2 text-lg underline decoration-doodle decoration-2 underline-offset-[6px] transition hover:decoration-foreground"
          >
            <Mail className="size-4" strokeWidth={1.6} /> {siteConfig.email}
          </a>

          <ul className="mt-6 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-border text-muted transition hover:border-foreground hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="md:pt-24">
          <div className="hand -rotate-[4deg] space-y-4 text-2xl sm:text-[1.7rem]">
            {signOff.map((line) => (
              <p key={line.slice(0, 20)}>{line}</p>
            ))}
            <div className="flex items-center justify-end gap-3 pt-2">
              <Arrow className="w-12 rotate-[160deg] -scale-y-100" delay={0.6} />
              <p className="text-3xl font-bold">{siteConfig.name}</p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-6 text-center text-xs text-muted sm:px-8">
          © {year} {siteConfig.brand} · Designed & built by {siteConfig.name} with Next.js{" "}
          <Note className="ml-1 text-base" rotate={0}>
            (and a lot of care)
          </Note>
        </p>
      </div>
    </footer>
  );
}
