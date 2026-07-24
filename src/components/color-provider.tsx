"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { product, type ColorId, type ProductVariant } from "@/data/product";

type ColorContextValue = {
  colorId: ColorId;
  variant: ProductVariant;
  variants: readonly ProductVariant[];
  setColorId: (colorId: ColorId) => void;
};

const ColorContext = createContext<ColorContextValue | null>(null);

export function ColorProvider({ children }: { children: ReactNode }) {
  const [colorId, setColorId] = useState<ColorId>(product.variants[0].id);

  const variant = useMemo(
    () =>
      product.variants.find((item) => item.id === colorId) ??
      product.variants[0],
    [colorId]
  );

  const handleSetColorId = useCallback((next: ColorId) => {
    setColorId(next);
  }, []);

  const value = useMemo(
    () => ({
      colorId,
      variant,
      variants: product.variants,
      setColorId: handleSetColorId,
    }),
    [colorId, variant, handleSetColorId]
  );

  return (
    <ColorContext.Provider value={value}>{children}</ColorContext.Provider>
  );
}

export function useColor() {
  const context = useContext(ColorContext);
  if (!context) {
    throw new Error("useColor must be used within ColorProvider");
  }
  return context;
}

/** Like `useColor`, but returns `null` outside of a `ColorProvider` instead of throwing. */
export function useColorOptional() {
  return useContext(ColorContext);
}
