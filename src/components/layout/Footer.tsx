import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/config/site";

export function Footer() {
  const socials = [
    { href: siteConfig.socials.github, label: "GitHub", Icon: GithubIcon },
    { href: siteConfig.socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: siteConfig.socials.twitter, label: "X / Twitter", Icon: XIcon },
    { href: `mailto:${siteConfig.email}`, label: "Email", Icon: Mail },
  ];

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <Link href="/" className="font-semibold">
            {siteConfig.brand}
          </Link>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} {siteConfig.brand}. Built with Next.js & a lot of care.
          </p>
        </div>
        <ul className="flex gap-2">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-border text-muted transition hover:border-accent hover:text-foreground"
              >
                <Icon className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
