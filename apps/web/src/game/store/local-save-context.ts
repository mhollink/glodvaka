import { createContext, useContext } from "react";

export const LocalSaveContext = createContext<(() => Promise<void>) | null>(
  null,
);

export function useFlushLocalSave() {
  const flushLocalSave = useContext(LocalSaveContext);

  if (!flushLocalSave) {
    throw new Error("Local save persistence is not available.");
  }

  return flushLocalSave;
}
