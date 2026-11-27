"use client";

import { useSyncExternalStore } from "react";
import { EMPTY_CUSTOMER, FIELDS, type Customer, type Field, type Order } from "./checkout";
import { createLocalStore } from "./local-store";

/* Both records stay in this browser only; they leave it when the shopper sends the WhatsApp message. */
const isCustomer = (v: unknown): v is Customer =>
  !!v && typeof v === "object" && FIELDS.every((f) => typeof (v as Customer)[f] === "string");
const draft = createLocalStore<Customer>("scenture-customer-v1", EMPTY_CUSTOMER, isCustomer);

const isOrder = (v: unknown): v is Order | null => {
  if (v === null) return true;
  const o = v as Order;
  return !!o && typeof o.id === "string" && typeof o.total === "number" && Array.isArray(o.items) && Array.isArray(o.lines) && isCustomer(o.customer);
};
const last = createLocalStore<Order | null>("scenture-order-v1", null, isOrder);

export const useCustomer = draft.useStore;
export const useLastOrder = last.useStore;

export const checkoutActions = {
  setField: (field: Field, value: string) => draft.write({ ...draft.read(), [field]: value }),
  clearDetails: () => draft.write(EMPTY_CUSTOMER),
  lastOrder: () => last.read(),
  saveOrder: (order: Order) => last.write(order),
  /** Keeps the address for next time; per-order notes are dropped. */
  markSent: () => {
    const order = last.read();
    if (order) last.write({ ...order, status: "sent" });
    draft.write({ ...draft.read(), notes: "", instructions: "" });
  },
};

const noop = () => () => {};
/** False during server render and hydration, true once saved bag/details can be trusted. */
export const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);
