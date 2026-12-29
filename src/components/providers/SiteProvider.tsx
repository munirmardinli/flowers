"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import type { Dictionary, Locale } from "@/modular/types";
import type { ViewKey } from "@/lib/view";

interface SiteContextValue {
  locale: Locale;
  view: ViewKey | null;
  dict: Dictionary;
}

const SiteContext = createContext<SiteContextValue | null>(null);

interface SiteProviderProps extends SiteContextValue {
  children: ReactNode;
}

export function SiteProvider({
  locale,
  view,
  dict,
  children,
}: SiteProviderProps) {
  return (
    <SiteContext.Provider value={{ locale, view, dict }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const value = useContext(SiteContext);
  if (!value) {
    throw new Error("useSite must be used within SiteProvider");
  }
  return value;
}
