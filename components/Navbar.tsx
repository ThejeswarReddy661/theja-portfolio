"use client";

import { useState } from "react";

const navigation = [
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Skills",
    href: "#skills",
  },
  {
    label: "Experience",
    href: "#experience",
  },
  {
    label: "Projects",
    href: "#projects",
  },
  {
    label: "Education",
    href: "#education",
  },
  {
    label: "Certifications",
    href: "#certifications",
  },
  {
    label: "GitHub",
    href: "#engineering",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <nav className="mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between py-5">
          <a
            href="#home"
            onClick={closeMenu}
            className="text-sm font-semibold uppercase tracking-[0.25em] text-white"
          >
            Theja
          </a>

          <div className="hidden items-center gap-4 text-sm text-zinc-400 xl:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/resume/thejeswar-reddy-mallu-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full border border-white/15 px-4 py-2 text-sm text-white transition hover:border-white/40 hover:bg-white/10 sm:inline-flex"
            >
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-14 items-center justify-center rounded-full border border-white/15 text-xs font-medium uppercase tracking-[0.12em] text-white transition hover:border-white/40 hover:bg-white/10 xl:hidden"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-all duration-500 ease-out xl:hidden ${
            menuOpen
              ? "max-h-[720px] border-t border-white/10 opacity-100"
              : "max-h-0 border-t border-transparent opacity-0"
          }`}
        >
          <div className="py-6">
            <div className="flex flex-col">
              {navigation.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="group flex items-center justify-between border-b border-white/10 py-4 text-lg text-zinc-300 transition hover:text-white"
                >
                  <span>{item.label}</span>

                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-zinc-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-zinc-600 transition-transform group-hover:translate-x-1 group-hover:text-white"
                    >
                      →
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <a
                href="/resume/thejeswar-reddy-mallu-resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black"
              >
                Resume
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/thejeswar-reddy-mallu/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300"
              >
                LinkedIn
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="https://github.com/ThejeswarReddy661"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300"
              >
                GitHub
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}