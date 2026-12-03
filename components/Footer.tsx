import { SocialIcons } from "./SocialIcons";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Technologies", href: "#technologies" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#08090D] py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-10 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-white">
              Alazar Ayele
            </p>
            <p className="mt-1 font-mono text-xs tracking-wider text-[#AABBD3] uppercase">
              Software Engineer
            </p>
            <a
              href="mailto:ayelealazar887@gmail.com"
              className="mt-3 inline-block text-sm text-[#AABBD3] transition-colors hover:text-white"
            >
              ayelealazar887@gmail.com
            </a>
          </div>

          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#AABBD3] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <SocialIcons />
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[#AABBD3] sm:flex-row sm:items-center">
          <p>&copy; 2026 Alazar Ayele. All rights reserved.</p>
          <p className="font-mono text-[11px] tracking-wider uppercase">
            Built with Next.js &amp; Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
