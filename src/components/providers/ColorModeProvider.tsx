"use client";

import type { PaletteMode } from "@mui/material/styles";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

interface ColorModeContextValue {
  mode: PaletteMode;
  toggleMode: () => void;
}

const ColorModeContext = createContext<ColorModeContextValue>({
  mode: "light",
  toggleMode: () => undefined,
});

const STORAGE_KEY = "knorr-theme";

function subscribeMode(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("storage", onStoreChange);
  media.addEventListener("change", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    media.removeEventListener("change", onStoreChange);
  };
}

function readStoredMode(): PaletteMode {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getServerMode(): PaletteMode {
  return "light";
}

export function ColorModeProvider({ children }: { children: ReactNode }) {
  const storedMode = useSyncExternalStore(
    subscribeMode,
    readStoredMode,
    getServerMode,
  );
  const [override, setOverride] = useState<PaletteMode | null>(null);
  const mode = override ?? storedMode;

  const toggleMode = useCallback(() => {
    const next = mode === "light" ? "dark" : "light";
    window.localStorage.setItem(STORAGE_KEY, next);
    setOverride(next);
  }, [mode]);

  const value = useMemo(() => ({ mode, toggleMode }), [mode, toggleMode]);

  return (
    <ColorModeContext.Provider value={value}>{children}</ColorModeContext.Provider>
  );
}

export function useColorMode() {
  return useContext(ColorModeContext);
}
