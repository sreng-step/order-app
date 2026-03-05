import { User } from "@/types/User";
import { create } from "zustand";

export const useUser = create<{
  user: User | null;
  setUser: (user: User | null) => void;
}>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
