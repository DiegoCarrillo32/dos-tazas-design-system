import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes, last-wins on conflicts.
 *
 * Lives inside `design-system/` rather than the app's `lib/` so the package is
 * self-contained: consumers install it and resolve every import relatively,
 * with no `@/*` path alias of ours to reproduce.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
