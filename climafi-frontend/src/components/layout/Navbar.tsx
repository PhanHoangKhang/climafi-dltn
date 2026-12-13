import { useState } from "react";
import { ArrowRight, CloudRain, Menu, X } from "lucide-react";

const links = [
  ["#features", "Features"],
  ["#how-it-works", "How It Works"],
  ["#about", "About"],
];

export default function HomeNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-5 lg:px-8">
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand">
            <CloudRain size={21} className="text-white" />
          </span>
          <span className="text-xl font-bold tracking-tight">ClimaFi</span>
        </a>
        <div className="hidden items-center gap-9 md:flex">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-text-secondary transition hover:text-brand"
            >
              {label}
            </a>
          ))}
        </div>
        <a
          href="/dashboard"
          className="inline-flex items-center gap-3 rounded-lg bg-text-primary px-6 py-2.5 text-sm font-medium text-white transition hover:bg-text-secondary"
        >
          Get Started <ArrowRight size={17} />
        </a>
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 hover:bg-surface-secondary md:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="border-t border-border bg-white px-5 py-5 md:hidden">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-5">
            {links.map(([href, label]) => (
              <a key={href} href={href} onClick={closeMenu} className="text-sm">
                {label}
              </a>
            ))}
            <a
              href="/dashboard"
              className="inline-flex items-center gap-3 rounded-lg bg-text-primary px-6 py-3.5 text-sm font-medium text-white transition hover:bg-text-secondary"
            >
              Get Started <ArrowRight size={17} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
