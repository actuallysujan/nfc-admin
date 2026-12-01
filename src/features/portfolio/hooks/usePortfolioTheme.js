"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  DEFAULT_TEMPLATE_ID,
  PORTFOLIO_THEME_EVENT,
  TEMPLATE_IDS,
  resolveActiveTemplate,
  setStoredTemplate,
} from "@/features/portfolio/templates/template.constants";

function subscribeToTheme(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(PORTFOLIO_THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(PORTFOLIO_THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function usePortfolioTheme({ profile, searchTemplate = "" } = {}) {
  const userId = profile?.userId;

  const getSnapshot = useCallback(
    () => resolveActiveTemplate({ profile, searchTemplate }),
    [profile, searchTemplate]
  );

  const activeTemplate = useSyncExternalStore(
    subscribeToTheme,
    getSnapshot,
    () => DEFAULT_TEMPLATE_ID
  );

  const changeTemplate = useCallback(
    (templateId) => {
      if (userId) {
        setStoredTemplate(userId, templateId);
      }
    },
    [userId]
  );

  return {
    activeTemplate,
    isTerracotta: activeTemplate === TEMPLATE_IDS.TERRACOTTA_EDITORIAL,
    isSwiss: activeTemplate === TEMPLATE_IDS.SWISS_EDITORIAL,
    changeTemplate,
  };
}
