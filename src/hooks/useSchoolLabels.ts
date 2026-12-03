import { useQuery } from "@tanstack/react-query";

import { tenantsApi } from "@/api/tenants";
import { useAuth } from "@/hooks/useAuth";
import { ACADEMIC_QUERY_KEY, DEFAULT_LABELS, INSTITUTION } from "@/lib/academic";
import type { InstitutionType, SchoolLabels } from "@/types/academic";

const LABELS_STALE_MS = 5 * 60 * 1000;

interface SchoolLabelsState {
  labels: SchoolLabels;
  institutionType: InstitutionType | undefined;
  /** Only academies run dated cohorts; schools and universities never see start and end dates on a class. */
  usesCohorts: boolean;
  /** Universities and academies group classes under programmes; schools do not. */
  usesProgrammes: boolean;
  /** The school asked to see every menu and field, whatever its type. */
  showAllFeatures: boolean;
  isLoading: boolean;
}

/** The school's own words for level, class, subject and term; the pre-template defaults until they load. */
export const useSchoolLabels = (): SchoolLabelsState => {
  const { user, isSuperAdmin } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ACADEMIC_QUERY_KEY.TENANT_ME,
    queryFn: () => tenantsApi.getMe(),
    enabled: Boolean(user?.tenant) && !isSuperAdmin,
    staleTime: LABELS_STALE_MS,
    select: (response) => response.data.data,
  });
  return {
    labels: data?.labels ?? DEFAULT_LABELS,
    institutionType: data?.institutionType,
    usesCohorts: Boolean(data?.showAllFeatures) || data?.institutionType === INSTITUTION.ACADEMY,
    usesProgrammes:
      Boolean(data?.showAllFeatures) || (data?.institutionType !== undefined && data.institutionType !== INSTITUTION.SCHOOL),
    showAllFeatures: Boolean(data?.showAllFeatures),
    isLoading,
  };
};
