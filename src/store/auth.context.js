"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "@/api/auth.api";
import {
  AUTH_UNAUTHORIZED_EVENT,
  extractApiErrorMessage,
} from "@/api/client";
import {
  AUTH_QUERY_KEYS,
  AUTH_STATUS,
  ROLES,
  VALID_ROLES,
  getHomeRouteForRole,
} from "@/store/auth.constants";
import {
  clearAuthStorage,
  getStoredToken,
  getStoredUser,
  setStoredToken,
  setStoredUser,
} from "@/store/auth.storage";

const initialState = {
  status: AUTH_STATUS.CHECKING,
  user: null,
  token: null,
  error: null,
};

function authReducer(state, action) {
  switch (action.type) {
    case "SESSION_VERIFIED":
    case "LOGIN_SUCCESS":
      return {
        status: AUTH_STATUS.AUTHENTICATED,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };
    case "AUTH_ERROR":
      return {
        status: AUTH_STATUS.UNAUTHENTICATED,
        user: null,
        token: null,
        error: action.payload,
      };
    case "CLEAR_ERROR":
      return {
        ...state,
        error: null,
      };
    case "USER_UPDATED":
      return {
        ...state,
        user: action.payload,
      };
    case "LOGOUT":
    case "SESSION_CLEARED":
      return {
        status: AUTH_STATUS.UNAUTHENTICATED,
        user: null,
        token: null,
        error: null,
      };
    default:
      return state;
  }
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const queryClient = useQueryClient();

  const verifySession = useCallback(async () => {
    const storedToken = getStoredToken();
    const storedUser = getStoredUser();

    if (!storedToken) {
      await Promise.resolve();
      dispatch({ type: "SESSION_CLEARED" });
      return null;
    }

    if (storedUser?.role && !VALID_ROLES.includes(storedUser.role)) {
      clearAuthStorage();
      await Promise.resolve();
      dispatch({ type: "SESSION_CLEARED" });
      return null;
    }

    try {
      const { user } = await authApi.getProfile();

      if (!user || !VALID_ROLES.includes(user.role)) {
        clearAuthStorage();
        dispatch({
          type: "AUTH_ERROR",
          payload: "Your account role is not recognized.",
        });
        return null;
      }

      if (!user.isActive) {
        clearAuthStorage();
        dispatch({
          type: "AUTH_ERROR",
          payload: "Your account has been deactivated.",
        });
        return null;
      }

      setStoredUser(user);
      queryClient.setQueryData(AUTH_QUERY_KEYS.profile, user);
      dispatch({
        type: "SESSION_VERIFIED",
        payload: { token: storedToken, user },
      });
      return user;
    } catch {
      clearAuthStorage();
      queryClient.removeQueries({ queryKey: AUTH_QUERY_KEYS.all });
      dispatch({ type: "SESSION_CLEARED" });
      return null;
    }
  }, [queryClient]);

  useEffect(() => {
    let active = true;

    async function init() {
      if (!active) return;
      await verifySession();
    }

    init();

    const handleUnauthorized = () => {
      clearAuthStorage();
      queryClient.removeQueries({ queryKey: AUTH_QUERY_KEYS.all });
      dispatch({ type: "SESSION_CLEARED" });
    };

    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
    return () => {
      active = false;
      window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
    };
  }, [queryClient, verifySession]);

  const loginMutation = useMutation({
    mutationFn: authApi.login,
  });

  const login = useCallback(
    async ({ email, password }) => {
      dispatch({ type: "CLEAR_ERROR" });

      try {
        const result = await loginMutation.mutateAsync({ email, password });

        if (!result?.token || !result?.user) {
          throw new Error("Invalid authentication response from server.");
        }

        if (!VALID_ROLES.includes(result.user.role)) {
          clearAuthStorage();
          throw new Error("Your account role is not authorized to sign in.");
        }

        setStoredToken(result.token);
        setStoredUser(result.user);
        queryClient.setQueryData(AUTH_QUERY_KEYS.profile, result.user);

        dispatch({
          type: "LOGIN_SUCCESS",
          payload: { token: result.token, user: result.user },
        });

        return result;
      } catch (err) {
        const message = extractApiErrorMessage(
          err,
          "Unable to sign in. Please check your credentials."
        );
        dispatch({ type: "AUTH_ERROR", payload: message });
        throw new Error(message);
      }
    },
    [loginMutation, queryClient]
  );

  const logout = useCallback(() => {
    clearAuthStorage();
    queryClient.removeQueries({ queryKey: AUTH_QUERY_KEYS.all });
    dispatch({ type: "LOGOUT" });
  }, [queryClient]);

  const clearError = useCallback(() => {
    dispatch({ type: "CLEAR_ERROR" });
  }, []);

  const syncUser = useCallback(
    (nextUser) => {
      if (!nextUser) return;
      setStoredUser(nextUser);
      queryClient.setQueryData(AUTH_QUERY_KEYS.profile, nextUser);
      dispatch({ type: "USER_UPDATED", payload: nextUser });
    },
    [queryClient]
  );

  const role = state.user?.role || null;

  const value = useMemo(
    () => ({
      user: state.user,
      token: state.token,
      role,
      status: state.status,
      error: state.error,
      isChecking: state.status === AUTH_STATUS.CHECKING,
      isAuthenticated: state.status === AUTH_STATUS.AUTHENTICATED,
      isSuperAdmin: role === ROLES.SUPER_ADMIN,
      isAdmin: role === ROLES.ADMIN,
      isUser: role === ROLES.USER,
      homeRoute: getHomeRouteForRole(role),
      isLoggingIn: loginMutation.isPending,
      login,
      logout,
      refreshProfile: verifySession,
      syncUser,
      clearError,
    }),
    [
      state.user,
      state.token,
      role,
      state.status,
      state.error,
      loginMutation.isPending,
      login,
      logout,
      verifySession,
      syncUser,
      clearError,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
