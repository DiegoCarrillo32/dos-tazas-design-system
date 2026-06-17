"use client";

import * as React from "react";
import { Sun, Moon, Coffee } from "lucide-react";

import { useTheme } from "@/providers/ThemeProvider";
import { cn } from "@/lib/utils";
import { Foundations } from "./Foundations";
import { BasicShowcase } from "./BasicShowcase";
import { AdvancedShowcase } from "./AdvancedShowcase";

const navItems = [
  { id: "foundations", label: "Foundations" },
  { id: "basic", label: "Basic" },
  { id: "advanced", label: "Advanced" },
];

function ThemeToggle() {
  const { setTheme } = useTheme();
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    setTheme(next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="flex size-10 items-center justify-center rounded-full border border-warm-roast/20 text-expresso transition-colors hover:bg-warm-roast/10"
    >
      {dark ? <Moon className="size-5" /> : <Sun className="size-5" />}
    </button>
  );
}

export function Showcase() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-warm-roast/10 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-warm-roast text-white">
              <Coffee className="size-5" />
            </span>
            <div>
              <h1 className="text-xl font-heading text-expresso leading-none">Dos Tazas</h1>
              <p className="text-xs font-medium text-expresso/55">Design System</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <nav className="hidden items-center gap-1 sm:flex">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-full px-3 py-1.5 text-sm font-bold text-expresso/60 transition-colors hover:bg-warm-roast/10 hover:text-expresso"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Intro */}
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <p className="max-w-2xl text-sm leading-relaxed text-expresso/70">
          A self-contained component library encoding the Dos Tazas identity — the warm coffee
          palette, Gotham &amp; Titan One type, and rounded, softly-elevated surfaces. Built on the
          same tokens as the app, so every component is dark-mode-aware automatically. Flip the theme
          in the top-right to see it adapt.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
          <Tag>Tailwind v4 tokens</Tag>
          <Tag>class-variance-authority</Tag>
          <Tag>lucide-react</Tag>
          <Tag>Light + dark</Tag>
          <Tag>27 components</Tag>
        </div>
      </div>

      {/* Sections */}
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-12">
        <Foundations />
        <BasicShowcase />
        <AdvancedShowcase />
      </main>

      <footer className="border-t border-warm-roast/10 py-8 text-center text-xs text-expresso/40">
        Dos Tazas Design System · brewed with ☕
      </footer>
    </div>
  );
}

function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("rounded-full bg-warm-roast/10 px-3 py-1 text-expresso/70", className)}>{children}</span>
  );
}
