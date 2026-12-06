"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun, ArrowRight, UserRound } from "lucide-react";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = theme === "dark";

  return (
    <header className="fixed top-6 left-1/2 z-50 w-[92%] max-w-370 -translate-x-1/2">
      <nav
        style={{
          backgroundColor: "var(--header-bg)",
          borderColor: "var(--border)",
        }}
        className="
          flex items-center justify-between
          rounded-full border
          px-5 py-3
          backdrop-blur-xl
          transition-colors duration-300
          md:px-10
        "
      >
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-4">
          <span
            className="
              bg-linear-to-br
              from-primary-light
              via-primary
              to-accent
              bg-clip-text
              text-4xl font-black italic
              text-transparent
            "
          >
            R
          </span>

          <span className="text-lg font-semibold text-foreground">Rahimi</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-3 md:gap-7">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label="Toggle theme"
            className="
              flex items-center gap-3
              text-sm text-muted
              transition-colors
              hover:text-foreground
            "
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

          {/* Divider */}
          <div
            style={{ backgroundColor: "var(--border)" }}
            className="hidden h-7 w-px sm:block"
          />

          {/* Login */}
          <Link
            href="/login"
            className="
              flex shrink-0 items-center gap-2
              text-sm text-muted
              transition-colors
              hover:text-foreground
            "
          >
            <UserRound size={20} />

            <span className="hidden sm:block">Login</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
