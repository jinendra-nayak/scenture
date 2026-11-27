import Link from "next/link";
import { cn } from "@/lib/utils";

export type Variant = "solid" | "dark" | "outline" | "ghost-light";
type Common = { variant?: Variant; className?: string; children: React.ReactNode };

const base =
  "inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 text-label font-medium uppercase tracking-[0.16em] transition duration-300 motion-safe:hover:scale-[1.03] motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:!scale-100";
const styles: Record<Variant, string> = {
  solid: "bg-accent text-white hover:bg-accent-hover",
  dark: "bg-ink text-ivory hover:bg-night",
  outline: "border border-ink/30 text-ink hover:border-accent hover:bg-accent hover:text-white",
  "ghost-light": "border border-ivory/60 text-ivory hover:bg-ivory hover:text-ink",
};
export const buttonClass = (variant: Variant = "solid", className?: string) => cn(base, styles[variant], className);

export function Button({
  variant = "solid", className, children, ...rest
}: Common & Omit<React.ComponentProps<"button">, "className" | "children">) {
  return <button className={cn(base, styles[variant], className)} {...rest}>{children}</button>;
}

export function ButtonLink({
  variant = "solid", className, children, href, ...rest
}: Common & { href: string } & Omit<React.ComponentProps<typeof Link>, "className" | "children" | "href">) {
  return <Link href={href} className={cn(base, styles[variant], className)} {...rest}>{children}</Link>;
}
