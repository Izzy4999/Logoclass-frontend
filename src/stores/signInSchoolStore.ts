import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { LAST_SCHOOL_STORAGE_KEY } from "@/lib/school-identity";

interface SignInSchoolState {
  /** Slug picked on the platform page; branding is fetched fresh, so a stale slug just falls back to the picker. */
  rememberedSlug: string | null;
  remember: (slug: string) => void;
  forget: () => void;
}

export const useSignInSchoolStore = create<SignInSchoolState>()(
  persist(
    (set) => ({
      rememberedSlug: null,
      remember: (slug) => set({ rememberedSlug: slug }),
      forget: () => set({ rememberedSlug: null }),
    }),
    { name: LAST_SCHOOL_STORAGE_KEY, storage: createJSONStorage(() => localStorage) },
  ),
);
