"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAnimationControls, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Lock } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { useCart } from "@/components/cart/use-cart";
import { fieldError, invalidFields, normalizeMobile, type Field as Name } from "@/lib/checkout";
import { checkoutActions, useCustomer, useHydrated } from "@/lib/checkout-store";
import { CheckoutSkeleton } from "./checkout-shell";
import { EmptyCheckout } from "./empty-checkout";
import { Field } from "./field";
import { OrderSummary } from "./order-summary";

const REQUIRED: Name[] = ["name", "mobile", "house", "street", "city", "state", "pin"];

export function DetailsForm() {
  const router = useRouter();
  const hydrated = useHydrated();
  const customer = useCustomer();
  const { resolved } = useCart();
  const [touched, setTouched] = useState<Partial<Record<Name, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const shake = useAnimationControls();
  const reduce = useReducedMotion();

  if (!hydrated) return <CheckoutSkeleton />;
  if (resolved.length === 0) return <EmptyCheckout />;

  const ready = REQUIRED.filter((f) => !fieldError(f, customer)).length;

  const bind = (name: Name) => {
    const problem = fieldError(name, customer);
    return {
      name,
      value: customer[name],
      required: REQUIRED.includes(name),
      error: attempted || touched[name] ? problem : null,
      valid: !problem && customer[name].trim() !== "",
      onChange: (v: string) => checkoutActions.setField(name, name === "pin" ? v.replace(/\D/g, "").slice(0, 6) : v),
      onBlur: () => {
        // an untouched, empty field is not an error yet: wait until something is typed or Continue is pressed
        if (customer[name].trim()) setTouched((t) => ({ ...t, [name]: true }));
        if (name === "mobile") {
          const tidy = normalizeMobile(customer.mobile);
          if (tidy) checkoutActions.setField("mobile", tidy);
        }
      },
    };
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const bad = invalidFields(customer);
    if (bad.length === 0) return router.push("/checkout/review");
    setAttempted(true);
    if (!reduce) shake.start({ x: [0, -10, 9, -6, 4, 0], transition: { duration: 0.45 } });
    e.currentTarget.querySelector<HTMLElement>(`[name="${bad[0]}"]`)?.focus();
  };

  const clear = () => {
    checkoutActions.clearDetails();
    setTouched({});
    setAttempted(false);
  };

  const badCount = attempted ? invalidFields(customer).length : 0;
  const group = "h-card text-2xl text-ink";

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
      <aside className="h-fit lg:sticky lg:top-28 lg:order-2 lg:col-span-5"><OrderSummary /></aside>

      <form noValidate onSubmit={submit} className="lg:col-span-7" aria-label="Customer and delivery information">
        <div className="mb-8">
          <div className="flex justify-between text-xs text-mute">
            <p>Fields marked <span className="text-clay">*</span> are required.</p>
            <p aria-live="polite">{ready} of {REQUIRED.length} done</p>
          </div>
          <div className="mt-2 h-1 overflow-hidden bg-ink/10" aria-hidden>
            <motion.div className="h-full origin-left bg-accent" initial={false} animate={{ scaleX: ready / REQUIRED.length }} transition={{ type: "spring", stiffness: 120, damping: 22 }} />
          </div>
        </div>

        <fieldset>
          <legend className={group}>Your contact</legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field {...bind("name")} label="Full name" autoComplete="name" className="sm:col-span-2" />
            <Field {...bind("mobile")} label="Mobile number" type="tel" inputMode="tel" autoComplete="tel-national" prefix="+91" placeholder="98765 43210" hint="We use this to confirm your order and delivery." />
            <Field {...bind("email")} label="Email address" type="email" inputMode="email" autoComplete="email" />
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <legend className={group}>Delivery address</legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field {...bind("house")} label="House / flat number" autoComplete="address-line1" />
            <Field {...bind("street")} label="Street / area" autoComplete="address-line2" />
            <Field {...bind("landmark")} label="Landmark" className="sm:col-span-2" />
            <Field {...bind("city")} label="City" autoComplete="address-level2" />
            <Field {...bind("state")} label="State" kind="state" autoComplete="address-level1" />
            <Field {...bind("pin")} label="PIN code" inputMode="numeric" autoComplete="postal-code" placeholder="6 digits" />
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <legend className={group}>Anything else?</legend>
          <div className="mt-5 grid gap-5">
            <Field {...bind("instructions")} label="Delivery instructions" kind="textarea" placeholder="Best time to deliver, gate code…" />
            <Field {...bind("notes")} label="Order notes" kind="textarea" placeholder="Gift message, occasion, anything we should know" />
          </div>
        </fieldset>

        {badCount > 0 && (
          <p role="status" className="mt-6 border-l-2 border-clay pl-3 text-sm text-clay">
            Please check {badCount} field{badCount === 1 ? "" : "s"} above before continuing.
          </p>
        )}

        <motion.div animate={shake} className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <ButtonLink href="/cart" variant="outline">Back to bag</ButtonLink>
          <Button type="submit" className="group">
            Review order <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </motion.div>

        <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-mute">
          <Lock aria-hidden className="mt-0.5 size-3.5 shrink-0" />
          <span>Your details are saved only in this browser and are shared with Scenture when you send your order on WhatsApp.{" "}
            <button type="button" onClick={clear} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">Clear my details</button>
          </span>
        </p>
      </form>
    </div>
  );
}
