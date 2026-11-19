"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CartDrawer } from "./cart-drawer";

type Ctx = { open: boolean; openCart: () => void; closeCart: () => void };
const CartUI = createContext<Ctx | null>(null);

export function useCartUI() {
  const c = useContext(CartUI);
  if (!c) throw new Error("useCartUI must be used inside <CartProvider>");
  return c;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, openCart, closeCart }), [open, openCart, closeCart]);
  return (
    <CartUI.Provider value={value}>
      {children}
      <CartDrawer />
    </CartUI.Provider>
  );
}
