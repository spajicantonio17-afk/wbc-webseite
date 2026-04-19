import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Produkt } from "./produkte";

export interface WarenkorbItem {
  produkt: Produkt;
  menge: number;
}

interface WarenkorbStore {
  items: WarenkorbItem[];
  addItem: (produkt: Produkt, menge?: number) => void;
  removeItem: (produktId: string) => void;
  updateMenge: (produktId: string, menge: number) => void;
  clearWarenkorb: () => void;
  gesamtbetrag: () => number;
  anzahlItems: () => number;
}

export const useWarenkorb = create<WarenkorbStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (produkt, menge = 1) => {
        set((state) => {
          const existing = state.items.find((i) => i.produkt.id === produkt.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.produkt.id === produkt.id
                  ? { ...i, menge: i.menge + menge }
                  : i
              ),
            };
          }
          return { items: [...state.items, { produkt, menge }] };
        });
      },
      removeItem: (produktId) =>
        set((state) => ({
          items: state.items.filter((i) => i.produkt.id !== produktId),
        })),
      updateMenge: (produktId, menge) =>
        set((state) => ({
          items:
            menge <= 0
              ? state.items.filter((i) => i.produkt.id !== produktId)
              : state.items.map((i) =>
                  i.produkt.id === produktId ? { ...i, menge } : i
                ),
        })),
      clearWarenkorb: () => set({ items: [] }),
      gesamtbetrag: () =>
        get().items.reduce(
          (sum, item) => sum + item.produkt.preis * item.menge,
          0
        ),
      anzahlItems: () =>
        get().items.reduce((sum, item) => sum + item.menge, 0),
    }),
    { name: "warenkorb-storage" }
  )
);
