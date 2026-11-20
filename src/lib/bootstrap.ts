import axios from "axios";
import { useAuthStore } from "@/stores/authStore";
import { API_BASE_URL as BASE_URL } from "@/lib/api-url";

let bootstrapping: Promise<void> | null = null;

const refreshSession = async (): Promise<void> => {
  const { isAuthenticated, setAccessToken, logout } = useAuthStore.getState();
  if (!isAuthenticated) return;

  try {
    const res = await axios.post(`${BASE_URL}/auth/refresh`, {}, { withCredentials: true });
    setAccessToken(res.data.data.accessToken as string);
  } catch {
    logout();
  }
};

/**
 * Called on app startup: exchanges the HttpOnly refresh cookie for a new access token so a reload keeps the
 * session. Single-flight, because React StrictMode mounts twice in development and every refresh rotates the token.
 */
export const bootstrapAuth = (): Promise<void> => {
  bootstrapping ??= refreshSession();
  return bootstrapping;
};
