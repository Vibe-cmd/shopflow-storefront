import { create } from "zustand";

type AuthState = {
  userId: number | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (userId: number, token: string) => void;
  clearAuth: () => void;
};

const useAuthStore = create<AuthState>((set) => ({
  userId: null,
  token: null,
  isAuthenticated: false,
  setAuth: (userId, token) => set({ userId, token, isAuthenticated: true }),
  clearAuth: () => set({ userId: null, token: null, isAuthenticated: false }),
}));

export default useAuthStore;
