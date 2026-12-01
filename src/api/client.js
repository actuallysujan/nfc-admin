import axios from "axios";
import { clearAuthStorage, getStoredToken } from "@/store/auth.storage";
import { API_ENDPOINTS } from "@/api/endpoints";
import { CLIENT_API_BASE_URL } from "@/config/env";

export const AUTH_UNAUTHORIZED_EVENT = "auth:unauthorized";

const apiClient = axios.create({
  baseURL: CLIENT_API_BASE_URL,
  timeout: 60000, // 60 seconds (accommodates Render free tier cold-start wake-up)
  headers: {
    "Content-Type": "application/json",
  },
});

export function extractApiErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  if (!error) return fallback;
  if (error.response?.data?.message) return error.response.data.message;
  if (error.code === "ECONNABORTED") {
    return "The server took too long to respond. The backend may be waking up, please try again in a moment.";
  }
  if (error.message === "Network Error") {
    return "Unable to reach the server. Please check your connection or backend URL.";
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
