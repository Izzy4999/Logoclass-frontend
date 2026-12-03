import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { authApi } from "@/api/auth";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { RegisterSchoolValues } from "@/schemas/register-school";

export const TENANTS_PATH = "/super/tenants" as const;

export const useCreateSchool = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (values: RegisterSchoolValues) => authApi.createSchool(values),
    onSuccess: (_response, values) => {
      void queryClient.invalidateQueries({ queryKey: ["tenants"] });
      toast.success(`${values.schoolName} is live`, `Login details were emailed to ${values.adminEmail}.`);
      navigate(TENANTS_PATH);
    },
    onError: toastApiError("Could not create the school"),
  });
};
