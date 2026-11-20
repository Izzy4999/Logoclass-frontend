import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { authApi } from "@/api/auth";
import { toastApiError } from "@/lib/api-error";
import { useAuthStore } from "@/stores/authStore";

/** Signs in, stores the session, and routes to the dashboard or the forced password change. */
export const useLogin = () => {
  const navigate = useNavigate();
  const { setAuth, setMustChangePassword } = useAuthStore();

  return useMutation({
    mutationFn: authApi.login,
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
    onError: toastApiError("Couldn't sign you in"),
  });
};
