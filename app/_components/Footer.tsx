"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowUp, Mail, ArrowUpRight, GitForkIcon, Link2 } from "lucide-react";

import useMounted from "../_lib/useMounted";

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });

  return () => window.removeEventListener("scroll", onChange);
};

const hasScrolled = () => window.scrollY > 300;

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const mounted = useMounted();
  const showTop = useSyncExternalStore(
    subscribeToScroll,
    hasScrolled,
    () => false,
  );

  const year = mounted ? new Date().getFullYear() : 2026;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative mt-auto border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-11">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-[1.5fr_1fr_1fr] sm:gap-8">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-lg font-bold tracking-tight"
            >
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm text-primary-foreground">
                R
              </span>
              Rahimi<span className="text-primary">.</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-muted">
              Front-end developer focused on building modern, responsive and
              meaningful web experiences.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted">
              Explore
            </h3>

            <nav className="flex flex-col items-start gap-3">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted">
              Connect
            </h3>

            <div className="flex flex-col gap-3">
              <a
                href="mailto:fwebstack@gmail.com"
                className="group flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
              >
                <Mail size={16} />
                Email
                <ArrowUpRight
                  size={13}
                  className="ml-auto opacity-0 transition group-hover:opacity-100"
                />
              </a>

              <a
                href="https://github.com/faraz-rahimi"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
              >
                <GitForkIcon size={16} />
                GitHub
                <ArrowUpRight
                  size={13}
                  className="ml-auto opacity-0 transition group-hover:opacity-100"
                />
              </a>

              <a
                href="https://www.linkedin.com/in/faraz-rahimi-ab8560414/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-sm text-muted transition-colors hover:text-primary"
              >
                <Link2 size={16} />
                LinkedIn
                <ArrowUpRight
                  size={13}
                  className="ml-auto opacity-0 transition group-hover:opacity-100"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-9 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-center text-xs text-muted sm:text-left">
            © {year} Faraz Rahimi. All rights reserved.
          </p>

          <p className="text-xs text-muted">Designed & built with care.</p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            tabIndex={showTop ? 0 : -1}
            className={`flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium transition-all duration-300 hover:border-primary hover:text-primary ${
              showTop
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0"
            }`}
          >
            Back to top
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
