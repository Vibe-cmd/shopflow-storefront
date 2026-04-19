import { create } from "zustand";

type CartItem = {
  product_id: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  total: number;
  setCart: (items: CartItem[]) => void;
  clearCart: () => void;
};

const useCartStore = create<CartState>((set) => ({
  items: [],
  total: 0,
  setCart: (items) =>
    set({
      items,
      total: items.reduce((sum, item) => sum + item.quantity, 0),
    }),
  clearCart: () => set({ items: [], total: 0 }),
}));

export default useCartStore;
