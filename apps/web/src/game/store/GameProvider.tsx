import type { PropsWithChildren } from "react";
import type { GameStoreApi } from "@/game";
import { GameContext } from "./game-context";
import { GameResetContext } from "./game-reset-context";

type Props = PropsWithChildren<{
  readonly store: GameStoreApi;
  readonly onReset?: () => Promise<void>;
}>;

export const GameProvider = ({ store, onReset, children }: Props) => (
  <GameContext.Provider value={store}>
    <GameResetContext.Provider value={onReset ?? null}>
      {children}
    </GameResetContext.Provider>
  </GameContext.Provider>
);
