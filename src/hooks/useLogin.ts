import { useMutation } from "@tanstack/react-query";
import type { AxiosResponse } from "axios";
import { useNavigate } from "react-router-dom";

import { authApi } from "@/api/auth";
import { toastApiError } from "@/lib/api-error";
import { useAuthStore } from "@/stores/authStore";
import type { ApiResponse } from "@/types/api";
import type { LoginResponse } from "@/types/auth";

const SIGN_IN_FAILED = "Couldn't sign you in";

/** Stores the session and routes to the dashboard or the forced password change. */
const useSignIn = <TDto,>(request: (dto: TDto) => Promise<AxiosResponse<ApiResponse<LoginResponse>>>) => {
  const navigate = useNavigate();
  const { setAuth, setMustChangePassword } = useAuthStore();

  return useMutation({
    mutationFn: request,
    onSuccess: (response) => {
      const { accessToken, mustChangePassword, user } = response.data.data;
      setAuth(user, accessToken);
      if (mustChangePassword) {
        setMustChangePassword(true);
        navigate("/change-password", { replace: true });
        return;
      }
      navigate("/dashboard", { replace: true });
    },
    onError: toastApiError(SIGN_IN_FAILED),
  });
};

export const useLogin = () => useSignIn(authApi.login);

export const useAdmissionLogin = () => useSignIn(authApi.loginWithAdmissionNumber);
