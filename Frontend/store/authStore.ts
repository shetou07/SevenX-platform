import create from 'zustand';

type AuthState = {
  user: any | null;
  setUser: (u: any | null) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (u) => set({ user: u }),
  logout: () => set({ user: null }),
}));
