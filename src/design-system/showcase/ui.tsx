import * as React from "react";

import { cn } from "@/lib/utils";

/** Presentational scaffolding for the showcase (not part of the DS itself). */

export function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-5">
        <h2 className="text-2xl font-heading text-expresso">{title}</h2>
        {description && <p className="mt-1 text-sm text-expresso/60">{description}</p>}
      </div>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  );
}

/** A labelled demo tile that frames a component example on the brand surface. */
export function Block({
  title,
  hint,
  children,
  className,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="rounded-2xl border border-warm-roast/10 bg-card shadow-sm shadow-warm-roast/5">
      <div className="flex items-baseline justify-between gap-3 border-b border-warm-roast/10 px-5 py-3">
        <h3 className="text-sm font-bold text-expresso">{title}</h3>
        {hint && <span className="text-xs text-expresso/45">{hint}</span>}
      </div>
      <div className={cn("flex flex-wrap items-center gap-4 p-6", className)}>{children}</div>
    </div>
  );
}

/** A small caption under an example, e.g. the variant name. */
export function Caption({ children }: { children: React.ReactNode }) {
  return <span className="text-xs font-medium text-expresso/45">{children}</span>;
}

/** Vertical example: centers content with a caption beneath. */
export function Stack({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2">
      {children}
      <Caption>{label}</Caption>
    </div>
  );
}
