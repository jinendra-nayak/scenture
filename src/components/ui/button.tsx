import Link from "next/link";
import { cn } from "@/lib/utils";

export type Variant = "solid" | "sage" | "outline" | "ghost-light";
type Common = { variant?: Variant; className?: string; children: React.ReactNode };

const base =
  "inline-flex min-h-12 items-center justify-center gap-2.5 whitespace-nowrap px-7 text-[0.78rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50";
export const buttonClass = (variant: Variant = "solid", className?: string) => cn(base, styles[variant], className);
const styles: Record<Variant, string> = {
  solid: "bg-ink text-ivory hover:bg-sage-deep",
  sage: "bg-sage-deep text-ivory hover:bg-ink",
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-ivory",
  "ghost-light": "border border-ivory/60 text-ivory hover:bg-ivory hover:text-ink",
};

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
