import { createContext, useContext } from "react";

export const GameResetContext = createContext<(() => Promise<void>) | null>(
  null,
);

export function useGameReset() {
  return useContext(GameResetContext);
}
