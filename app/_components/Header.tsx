"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Mail } from "lucide-react";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const isDark = theme === "dark";

  const contactRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);

    contactRef.current = document.getElementById("#contact");
  }, []);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className="fixed top-6 left-1/2 z-50 w-11/12 max-w-370 -translate-x-1/2">
      <nav
        style={{
          backgroundColor: "var(--header-bg)",
          borderColor: "var(--border)",
        }}
        className="flex items-center justify-between rounded-full border px-5 py-3 backdrop-blur-xl transition-colors duration-300 md:px-10"
      >
        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center gap-4">
          <span className="bg-linear-to-br from-primary-light via-primary to-accent bg-clip-text text-4xl font-black italic text-transparent">
            R
          </span>

          <span className="text-lg font-semibold text-foreground">Rahimi</span>
        </a>

        {/* Navigation */}
        <div className="flex items-center gap-3 md:gap-7">
          {/* Contact */}
          <button
            type="button"
            onClick={scrollToContact}
            className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <Mail size={20} />
            <span>Contact</span>
          </button>

          {/* Divider */}
          <div
            style={{ backgroundColor: "var(--border)" }}
            className="h-7 w-px"
          />

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
            className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-foreground"
          >
            {!mounted ? (
              <Moon size={25} />
            ) : isDark ? (
              <Sun size={25} className="text-warning" />
            ) : (
              <Moon size={25} className="text-foreground" fill="currentColor" />
            )}

            <span className="hidden md:block">
              {!mounted ? "Dark Mode" : isDark ? "Light Mode" : "Dark Mode"}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
