const API_VERSION = "v1";

// VITE_API_URL stays the unversioned API root (e.g. https://host/api); the version is added here so every call carries it.
const API_ROOT = (import.meta.env.VITE_API_URL ?? "http://localhost:3000/api").replace(/\/+$/, "");

export const API_BASE_URL = `${API_ROOT}/${API_VERSION}`;
