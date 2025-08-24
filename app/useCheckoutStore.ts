import { create } from 'zustand';

type CheckoutState = {
  address: string;
  setAddress: (address: string) => void;
};

export const useCheckoutStore = create<CheckoutState>((set) => ({
  address: '',
  setAddress: (address) => set({ address }),
}));
