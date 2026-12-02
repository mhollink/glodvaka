import type { GameContent } from "@glodvaka/content";
import type { GameSave } from "@glodvaka/domain";
import {
  getRecoveryNotice,
  reconcileGameSave,
  type SaveRecoveryNotice,
} from "@/game/persistence/save-reconciliation.ts";
import type { GameSaveRepository } from "./save-repository";
import { isGameSave } from "./save-validation";

export function createSaveManager(
  repository: GameSaveRepository,
  content: GameContent,
) {
  let pending: Promise<void> = Promise.resolve();

  const enqueue = <T>(operation: () => Promise<T>): Promise<T> => {
    const result = pending.then(operation);

    pending = result.then(
      () => undefined,
      () => undefined,
    );

    return result;
  };

  const load = (
    onRecovery?: (notice: SaveRecoveryNotice) => void,
  ): Promise<GameSave | null> =>
    enqueue(async () => {
      const value = await repository.load();

      if (value === undefined) {
        return null;
      }

      const reconciled = reconcileGameSave(value, content);

      if (!isGameSave(reconciled, content)) {
        throw new Error("The saved game is invalid or incompatible.");
      }

      if (reconciled !== value) {
        await repository.save(reconciled);

        const notice = getRecoveryNotice(value, reconciled);

        if (notice) {
          onRecovery?.(notice);
        }
      }

      return reconciled;
    });

  const save = (game: GameSave): Promise<void> =>
    enqueue(() => repository.save(game));
  const remove = (): Promise<void> => enqueue(() => repository.remove());
  const flush = (): Promise<void> => pending;

  return {
    load,
    save,
    remove,
    flush,
  };
}

export type SaveManager = ReturnType<typeof createSaveManager>;
