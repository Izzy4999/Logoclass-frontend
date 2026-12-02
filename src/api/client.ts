import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/stores/authStore";
import { API_BASE_URL as BASE_URL } from "@/lib/api-url";
import { isBillingLockError, notifyBillingLock } from "@/lib/billing";
import { isFeatureDisabledError, notifyFeatureDisabled } from "@/lib/features";
import type { ApiResponse } from "@/types/api";
import type { User } from "@/types/user";

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true, // send HttpOnly refresh_token cookie on every request
});

// ── Request interceptor: attach Bearer token ──────────────────────────────────
apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Response interceptor: handle 401 + token refresh ─────────────────────────
// A refused sign-in is a wrong password, not an expired session: show its error instead of refreshing.
const SIGN_IN_PATH = "/auth/login";

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value: string) => void;
  reject: (reason?: unknown) => void;
}> = [];

function processQueue(error: unknown, token: string | null = null) {
  failedQueue.forEach((p) => {
    if (error) {
      p.reject(error);
    } else {
      p.resolve(token!);
    }
  });
  failedQueue = [];
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    const isSignIn = originalRequest.url?.startsWith(SIGN_IN_PATH) ?? false;

    if (error.response?.status === 401 && !originalRequest._retry && !isSignIn) {
      const { setAccessToken, logout } = useAuthStore.getState();

      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return apiClient(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // No body needed — the HttpOnly refresh_token cookie is sent automatically
        const res = await axios.post(
          `${BASE_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );
        const newToken: string = res.data.data.accessToken;
        setAccessToken(newToken);
        processQueue(null, newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        logout();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    if (isBillingLockError(error)) notifyBillingLock(error);

    if (isFeatureDisabledError(error)) {
      notifyFeatureDisabled();
      // The menu and route guards read features from the stored user; refresh it so they stop offering the feature.
      apiClient
        .get<ApiResponse<User>>("/auth/me")
        .then((res) => useAuthStore.getState().updateUser(res.data.data))
        .catch((refreshError: unknown) => console.error("Could not refresh the user's features", refreshError));
    }

    return Promise.reject(error);
  }
);

export default apiClient;
