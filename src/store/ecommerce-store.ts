import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface CartItem {
  productId: string;
  quantity: number;
}

interface EcommerceState {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const normalizeQuantity = (quantity: number) => Math.max(1, Math.min(99, Math.round(quantity)));

export const useEcommerceStore = create<EcommerceState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      addToCart: (productId, quantity = 1) =>
        set((state) => {
          const qty = normalizeQuantity(quantity);
          const existing = state.cart.find((item) => item.productId === productId);

          if (!existing) {
            return { cart: [...state.cart, { productId, quantity: qty }] };
          }

          return {
            cart: state.cart.map((item) =>
              item.productId === productId
                ? { ...item, quantity: normalizeQuantity(item.quantity + qty) }
                : item,
            ),
          };
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.productId !== productId),
        })),
      updateCartQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { cart: state.cart.filter((item) => item.productId !== productId) };
          }

          return {
            cart: state.cart.map((item) =>
              item.productId === productId
                ? { ...item, quantity: normalizeQuantity(quantity) }
                : item,
            ),
          };
        }),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),
      isInWishlist: (productId) => get().wishlist.includes(productId),
    }),
    {
      name: 'sanai-ecommerce-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
      }),
    },
  ),
);
