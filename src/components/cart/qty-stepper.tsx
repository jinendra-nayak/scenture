"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { MAX_QTY, parseQty } from "@/lib/cart";
import { cn } from "@/lib/utils";

/** − / editable number / +. Typing any positive whole number works; invalid text is flagged and never applied. */
export function QtyStepper({
  value, onChange, min = 1, label = "Quantity", className,
}: { value: number; onChange: (n: number) => void; min?: number; label?: string; className?: string }) {
  const [draft, setDraft] = useState<string | null>(null);
  const errId = useId();
  const invalid = draft !== null && parseQty(draft) === null;
  const btn = "flex size-11 shrink-0 items-center justify-center text-ink transition-colors hover:bg-cream disabled:opacity-30";
  return (
    <div className={className}>
      <div role="group" aria-label={label} className={cn("inline-flex items-center overflow-hidden rounded-full border", invalid ? "border-clay" : "border-ink/25")}>
        <button type="button" aria-label="Decrease quantity" className={btn} disabled={value <= min} onClick={() => { setDraft(null); onChange(value - 1); }}>
          <Minus className="size-4" />
        </button>
        <input
          inputMode="numeric" pattern="[0-9]*" autoComplete="off" aria-label={label} aria-invalid={invalid} aria-describedby={invalid ? errId : undefined}
          value={draft ?? String(value)}
          onChange={(e) => { setDraft(e.target.value); const n = parseQty(e.target.value); if (n !== null) onChange(n); }}
          onBlur={() => setDraft(null)}
          className="h-11 w-14 bg-transparent text-center text-base tabular-nums outline-none focus:bg-cream/70"
        />
        <button type="button" aria-label="Increase quantity" className={btn} disabled={value >= MAX_QTY} onClick={() => { setDraft(null); onChange(value + 1); }}>
          <Plus className="size-4" />
        </button>
      </div>
      {invalid && <p id={errId} role="alert" className="mt-1.5 text-xs text-clay">Enter a whole number from 1 to {MAX_QTY}.</p>}
    </div>
  );
}
