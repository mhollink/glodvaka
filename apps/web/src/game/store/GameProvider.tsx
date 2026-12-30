import type { PropsWithChildren } from "react";
import type { GameStoreApi } from "@/game";
import { GameContext } from "./game-context";
import { GameResetContext } from "./game-reset-context";
import { LocalSaveContext } from "./local-save-context";

type Props = PropsWithChildren<{
  readonly store: GameStoreApi;
  readonly onReset?: () => Promise<void>;
  readonly onFlushLocalSave?: () => Promise<void>;
}>;

export const GameProvider = ({
  store,
  onReset,
  onFlushLocalSave,
  children,
}: Props) => (
  <GameContext.Provider value={store}>
    <GameResetContext.Provider value={onReset ?? null}>
      <LocalSaveContext.Provider value={onFlushLocalSave ?? null}>
        {children}
      </LocalSaveContext.Provider>
    </GameResetContext.Provider>
  </GameContext.Provider>
);
