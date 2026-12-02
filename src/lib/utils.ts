import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Build an absolute Strapi media URL; returns "" instead of "...auundefined" when the field is empty. */
export function strapiUrl(path?: string | null): string {
  if (!path) return "";
  return path.startsWith("http") ? path : `https://strapi.momentzevents.com.au${path}`;
}
