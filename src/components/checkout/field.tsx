"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, CircleAlert, ChevronDown } from "lucide-react";
import { MAX_LENGTH, STATES, type Field as Name } from "@/lib/checkout";
import { cn } from "@/lib/utils";

type Props = {
  name: Name;
  label: string;
  value: string;
  error: string | null;
  valid: boolean;
  required?: boolean;
  hint?: string;
  prefix?: string;
  kind?: "input" | "textarea" | "state";
  className?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
} & Pick<React.InputHTMLAttributes<HTMLInputElement>, "type" | "inputMode" | "autoComplete" | "placeholder" | "enterKeyHint">;

/** Labelled control with an inline error that slides in, and a tick once a filled value is good. */
export function Field({ name, label, value, error, valid, required, hint, prefix, kind = "input", className, onChange, onBlur, ...input }: Props) {
  const id = `checkout-${name}`;
  const note = `${id}-note`;
  const common = {
    id, name, value, required,
    "aria-invalid": !!error,
    "aria-describedby": error || hint ? note : undefined,
    autoComplete: input.autoComplete,
    onBlur,
    className: "field-control min-h-12 w-full bg-transparent px-3.5 text-base text-ink outline-none placeholder:text-mute/60",
  };
  return (
    <div className={className}>
      <label htmlFor={id} className="text-xs uppercase tracking-[0.18em] text-mute">
        {label} {required ? <span className="text-clay" aria-hidden>*</span> : <span className="normal-case tracking-normal">(optional)</span>}
      </label>
      <div className={cn(
        "relative mt-2 flex items-center rounded-field border bg-white/60 transition-[border-color,box-shadow] duration-300 focus-within:shadow-[0_0_0_3px_rgb(88_100_72/0.22)]",
        error ? "border-clay" : valid ? "border-accent/60" : "border-ink/25 focus-within:border-ink",
      )}>
        {prefix && <span className="border-r border-ink/15 py-3 pl-3.5 pr-3 text-base text-mute">{prefix}</span>}
        {kind === "textarea" ? (
          <textarea {...common} rows={2} maxLength={MAX_LENGTH[name]} placeholder={input.placeholder} onChange={(e) => onChange(e.target.value)} className={cn(common.className, "resize-none py-3")} />
        ) : kind === "state" ? (
          <>
            <select {...common} onChange={(e) => onChange(e.target.value)} className={cn(common.className, "appearance-none pr-16", !value && "text-mute")}>
              <option value="">Choose a state</option>
              {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-3 size-4 text-mute" />
          </>
        ) : (
          <input {...common} {...input} maxLength={name === "pin" ? undefined : MAX_LENGTH[name]} onChange={(e) => onChange(e.target.value)} />
        )}
        <AnimatePresence>
          {valid && kind !== "textarea" && (
            <motion.span aria-hidden initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: "spring", stiffness: 500, damping: 24 }}
              className={cn("pointer-events-none absolute flex size-5 items-center justify-center rounded-full bg-accent text-ivory", kind === "state" ? "right-9" : "right-3")}>
              <Check className="size-3" strokeWidth={3} />
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence initial={false}>
        {(error || hint) && (
          <motion.p key={error ? "error" : "hint"} id={note} role={error ? "alert" : undefined}
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }}
            className={cn("overflow-hidden text-xs", error ? "text-clay" : "text-mute")}>
            <span className="flex items-start gap-1.5 pt-1.5">{error && <CircleAlert aria-hidden className="mt-px size-3.5 shrink-0" />}{error ?? hint}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
