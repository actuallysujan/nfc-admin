import axios from "axios";
import { clearAuthStorage, getStoredToken } from "@/store/auth.storage";
import { API_ENDPOINTS } from "@/api/endpoints";

export const AUTH_UNAUTHORIZED_EVENT = "auth:unauthorized";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

export function extractApiErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  if (!error) return fallback;
  if (error.response?.data?.message) return error.response.data.message;
  if (error.code === "ECONNABORTED") return "Request timed out. Please try again.";
  if (error.message === "Network Error") {
    return "Unable to reach the server. Please check your connection.";
  }
  return error.message || fallback;
}

apiClient.interceptors.request.use(
  (config) => {
    const token = getStoredToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || "";
    const isLoginRequest = requestUrl.includes(API_ENDPOINTS.AUTH.LOGIN);

    if (status === 401 && !isLoginRequest && typeof window !== "undefined") {
      clearAuthStorage();
      window.dispatchEvent(new CustomEvent(AUTH_UNAUTHORIZED_EVENT));
    }

    error.userMessage = extractApiErrorMessage(error);
    return Promise.reject(error);
  }
);

export default apiClient;
