import { useMutation } from "@tanstack/react-query";

import { authApi } from "@/api/auth";
import { toastApiError } from "@/lib/api-error";
import type { RegisterSchoolValues } from "@/schemas/register-school";

export const useRegisterSchool = () =>
  useMutation({
    mutationFn: (values: RegisterSchoolValues) => authApi.register(values),
    onError: toastApiError("Could not submit your registration"),
  });
