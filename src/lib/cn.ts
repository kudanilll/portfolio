import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Joins conditional class names and lets the last conflicting Tailwind class win.
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
