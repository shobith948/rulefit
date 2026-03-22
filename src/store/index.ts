import { create } from 'zustand';

interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

interface AppState {
  user: User | null;
  isLoggedIn: boolean;
  setUser: (user: User | null) => void;
  totalDistance: number;
  zonesOwned: number;
  addDistance: (d: number) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  isLoggedIn: false,
  totalDistance: 0,
  zonesOwned: 0,
  setUser: (user) => set({ user, isLoggedIn: !!user }),
  addDistance: (d) => set((s) => ({ totalDistance: s.totalDistance + d })),
}));
