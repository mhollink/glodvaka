import type { GameSave } from "@glodvaka/domain";

export interface GameSaveRepository {
  load(): Promise<unknown>;
  save(game: GameSave): Promise<void>;
  remove(): Promise<void>;
}
