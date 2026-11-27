import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/* teach the class merger about the custom type tokens, so `text-label text-white` keeps both */
const twMerge = extendTailwindMerge({ extend: { theme: { text: ["label", "hero", "section"] } } });

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
