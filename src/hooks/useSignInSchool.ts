import { useQuery } from "@tanstack/react-query";

import { schoolsApi } from "@/api/schools";
import { SCHOOL_QUERY_KEYS } from "@/lib/school-identity";
import { useSignInSchoolStore } from "@/stores/signInSchoolStore";
import type { PublicSchool } from "@/types/school";

export type SignInSchoolSource = "subdomain" | "chosen" | null;

export interface SignInSchool {
  school: PublicSchool | null;
  /** "subdomain": the page itself names the school and it cannot be changed here. */
  source: SignInSchoolSource;
  isLoading: boolean;
  isError: boolean;
  retry: () => void;
}

/** The school this sign-in page is for: the subdomain's, else the one remembered on this device, else none (platform page). */
export const useSignInSchool = (): SignInSchool => {
  const rememberedSlug = useSignInSchoolStore((state) => state.rememberedSlug);

  const current = useQuery({
    queryKey: SCHOOL_QUERY_KEYS.current,
    queryFn: async () => (await schoolsApi.current()).data.data,
    staleTime: Infinity,
  });
  const onPlatformPage = current.isSuccess && current.data === null;

  const remembered = useQuery({
    queryKey: SCHOOL_QUERY_KEYS.bySlug(rememberedSlug ?? ""),
    queryFn: async () => (await schoolsApi.bySlug(rememberedSlug ?? "")).data.data,
    enabled: onPlatformPage && rememberedSlug !== null,
    staleTime: Infinity,
    retry: false,
  });

  if (current.data) {
    return { school: current.data, source: "subdomain", isLoading: false, isError: false, retry: () => void current.refetch() };
  }
  return {
    // A remembered school that is gone or closed answers 404: show the picker rather than an error.
    school: remembered.data ?? null,
    source: remembered.data ? "chosen" : null,
    isLoading: current.isLoading || remembered.isLoading,
    isError: current.isError,
    retry: () => void current.refetch(),
  };
};
