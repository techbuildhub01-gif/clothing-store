"use client";

import { create } from "zustand";
import type { ClothingSize, Gender, ProductCategory } from "@/data/mockCatalog";

export interface CartItem {
  variantId: string;
  productId: string;
  slug: string;
  title: string;
  imageUrl: string;
  size: ClothingSize;
  color: string;
  unitPricePaisa: number;
  quantity: number;
}

export type CatalogFilterKey =
  | "all"
  | "new-in"
  | "women"
  | "men"
  | "unstitched"
  | "ready-to-wear"
  | "mens-kurtas"
  | "festive"
  | ProductCategory;

interface StorefrontState {
  cartItems: CartItem[];
  isCartOpen: boolean;
  activeFilter: CatalogFilterKey;
  lastAddedMessage: string | null;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  updateQuantity: (variantId: string, delta: number) => void;
  removeFromCart: (variantId: string) => void;
  setCartOpen: (open: boolean) => void;
  setActiveFilter: (filter: CatalogFilterKey, genderHint?: Gender) => void;
  clearLastAddedMessage: () => void;
}

export const useStorefrontStore = create<StorefrontState>((set) => ({
  cartItems: [],
  isCartOpen: false,
  activeFilter: "all",
  lastAddedMessage: null,

  addToCart: (item) =>
    set((state) => {
      const existing = state.cartItems.find(
        (entry) => entry.variantId === item.variantId
      );
      const updated = existing
        ? state.cartItems.map((entry) =>
            entry.variantId === item.variantId
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          )
        : [...state.cartItems, { ...item, quantity: 1 }];

      return {
        cartItems: updated,
        lastAddedMessage: `${item.title} (${item.size}) added to bag`,
      };
    }),

  updateQuantity: (variantId, delta) =>
    set((state) => ({
      cartItems: state.cartItems
        .map((entry) =>
          entry.variantId === variantId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0),
    })),

  removeFromCart: (variantId) =>
    set((state) => ({
      cartItems: state.cartItems.filter((entry) => entry.variantId !== variantId),
    })),

  setCartOpen: (open) => set({ isCartOpen: open }),

  setActiveFilter: (filter) => set({ activeFilter: filter }),

  clearLastAddedMessage: () => set({ lastAddedMessage: null }),
}));
