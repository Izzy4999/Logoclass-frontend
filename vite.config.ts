import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // Set to the API origin (e.g. http://localhost:3000) with VITE_API_URL=/api to serve the API from the page's own
  // origin, as school subdomains (alpha.localhost) need: the refresh cookie is then host-only on that origin.
  const apiProxyTarget = env.VITE_DEV_API_PROXY;

  return {
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      port: 5173,
      strictPort: true,
      // School sign-in pages are subdomains of the dev host (alpha.localhost).
      allowedHosts: [".localhost"],
      ...(apiProxyTarget && { proxy: { "/api": { target: apiProxyTarget } } }),
    },
    optimizeDeps: {
      include: ["lottie-react"],
    },
  };
});
