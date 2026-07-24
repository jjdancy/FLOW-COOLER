"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { product, formatMoney } from "@/data/product";
import { clamp } from "@/lib/utils";

type QuantityContextValue = {
  quantity: number;
  setQuantity: (value: number) => void;
  increment: () => void;
  decrement: () => void;
  unitPrice: number;
  subtotal: number;
  subtotalDisplay: string;
};

const QuantityContext = createContext<QuantityContextValue | null>(null);

export function QuantityProvider({ children }: { children: ReactNode }) {
  const [quantity, setQuantityState] = useState<number>(
    product.checkout.defaultQuantity
  );

  const setQuantity = useCallback((value: number) => {
    setQuantityState(
      clamp(
        value,
        product.checkout.minQuantity,
        product.checkout.maxQuantity
      )
    );
  }, []);

  const increment = useCallback(() => {
    setQuantityState((current) =>
      clamp(
        current + 1,
        product.checkout.minQuantity,
        product.checkout.maxQuantity
      )
    );
  }, []);

  const decrement = useCallback(() => {
    setQuantityState((current) =>
      clamp(
        current - 1,
        product.checkout.minQuantity,
        product.checkout.maxQuantity
      )
    );
  }, []);

  const value = useMemo(() => {
    const subtotal = product.price * quantity;
    return {
      quantity,
      setQuantity,
      increment,
      decrement,
      unitPrice: product.price,
      subtotal,
      subtotalDisplay: formatMoney(subtotal),
    };
  }, [quantity, setQuantity, increment, decrement]);

  return (
    <QuantityContext.Provider value={value}>
      {children}
    </QuantityContext.Provider>
  );
}

export function useQuantity() {
  const context = useContext(QuantityContext);
  if (!context) {
    throw new Error("useQuantity must be used within QuantityProvider");
  }
  return context;
}
