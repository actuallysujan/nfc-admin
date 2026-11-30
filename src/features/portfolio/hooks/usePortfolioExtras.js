"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  DEFAULT_PORTFOLIO_EXTRAS,
  PORTFOLIO_EXTRAS_EVENT,
  getStoredPortfolioExtras,
  setStoredPortfolioExtras,
} from "@/features/portfolio/templates/portfolioExtras.storage";

function subscribeToExtras(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(PORTFOLIO_EXTRAS_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(PORTFOLIO_EXTRAS_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function usePortfolioExtras(userId) {
  const getSnapshot = useCallback(
    () => (userId ? JSON.stringify(getStoredPortfolioExtras(userId)) : ""),
    [userId]
  );

  const rawJson = useSyncExternalStore(
    subscribeToExtras,
    getSnapshot,
    () => ""
  );

  const extras = useMemo(() => {
    if (!rawJson) return DEFAULT_PORTFOLIO_EXTRAS;
    try {
      return JSON.parse(rawJson);
    } catch {
      return DEFAULT_PORTFOLIO_EXTRAS;
    }
  }, [rawJson]);

  const updateExtras = useCallback(
    (nextExtras) => {
      if (!userId) return;
      setStoredPortfolioExtras(userId, nextExtras);
    },
    [userId]
  );

  return { extras, updateExtras };
}
