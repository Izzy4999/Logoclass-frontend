import { academicUnitsApi } from "@/api/academic";
import { useCrudMutations } from "@/hooks/useCrudMutations";
import { ACADEMIC_QUERY_KEY } from "@/lib/academic";

export const useAcademicUnitMutations = () =>
  useCrudMutations(academicUnitsApi, ACADEMIC_QUERY_KEY.UNITS, "Unit");
