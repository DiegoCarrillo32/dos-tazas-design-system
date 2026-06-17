"use client";

import * as React from "react";
import {
  Coffee,
  Plus,
  Search,
  Bell,
  Star,
  Heart,
  Settings,
  User,
  Truck,
  Package,
  Trash2,
  Check,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { brandColors, semanticColors, typeScale, radiusScale, elevation, opacitySteps } from "../tokens";
import { Section, Block } from "./ui";

function Swatch({ token, swatch, light, dark, role }: { token: string; swatch: string; light: string; dark: string; role: string }) {
  return (
    <div className="flex w-40 flex-col gap-2">
      <div className={cn("h-16 rounded-xl border border-warm-roast/10", swatch)} />
      <div>
        <p className="font-mono text-xs font-bold text-expresso">{token}</p>
        <p className="text-[11px] text-expresso/50">{role}</p>
        <p className="mt-0.5 font-mono text-[10px] text-expresso/40">
          {light} · {dark}
        </p>
      </div>
    </div>
  );
}

const demoIcons = [
  ["Coffee", Coffee],
  ["Plus", Plus],
  ["Search", Search],
  ["Bell", Bell],
  ["Star", Star],
  ["Heart", Heart],
  ["Settings", Settings],
  ["User", User],
  ["Truck", Truck],
  ["Package", Package],
  ["Trash2", Trash2],
  ["Check", Check],
] as const;

export function Foundations() {
  return (
    <Section
      id="foundations"
      title="Foundations"
      description="The raw material — colors, type, shape and elevation — every component is assembled from."
    >
      <Block title="Brand palette" hint="five colors · light · dark" className="items-start">
        {brandColors.map((c) => (
          <Swatch key={c.token} {...c} />
        ))}
      </Block>

      <Block title="Semantic tokens" hint="shadcn vocabulary mapped onto the brand" className="items-start">
        {semanticColors.map((c) => (
          <Swatch key={c.token} {...c} />
        ))}
      </Block>

      <Block title="Depth via opacity" hint="the core habit — modifiers, not new shades" className="items-end">
        {opacitySteps.map(({ className, step }) => (
          <div key={step} className="flex flex-col items-center gap-1.5">
            <div className={cn("size-12 rounded-lg", className)} />
            <span className="font-mono text-[10px] text-expresso/50">expresso{step}</span>
          </div>
        ))}
      </Block>

      <Block title="Typography" hint="Titan One headings · Gotham body" className="flex-col !items-start gap-4">
        {typeScale.map((t) => (
          <div key={t.name} className="flex w-full flex-wrap items-baseline justify-between gap-2">
            <span className={cn(t.className, "text-expresso")}>{t.sample}</span>
            <span className="font-mono text-[11px] text-expresso/40">
              {t.name} · {t.usage}
            </span>
          </div>
        ))}
      </Block>

      <Block title="Radii" hint="rounded-* scale">
        {radiusScale.map((r) => (
          <div key={r.name} className="flex flex-col items-center gap-1.5">
            <div className={cn("size-14 border-2 border-coffee-fruit/40 bg-coffee-fruit/10", r.className)} />
            <span className="font-mono text-[10px] text-expresso/50">{r.name}</span>
          </div>
        ))}
      </Block>

      <Block title="Elevation" hint="warm, soft shadows — never hard gray">
        {elevation.map((e) => (
          <div key={e.name} className="flex flex-col items-center gap-2">
            <div className={cn("flex size-20 items-center justify-center rounded-2xl bg-card text-xs font-bold text-expresso/60", e.className)}>
              {e.name}
            </div>
            <span className="text-[10px] text-expresso/40">{e.usage}</span>
          </div>
        ))}
      </Block>

      <Block title="Iconography" hint="lucide-react, currentColor">
        {demoIcons.map(([name, Icon]) => (
          <div key={name} className="flex flex-col items-center gap-1.5">
            <Icon className="size-6 text-warm-roast" />
            <span className="font-mono text-[10px] text-expresso/40">{name}</span>
          </div>
        ))}
      </Block>
    </Section>
  );
}
