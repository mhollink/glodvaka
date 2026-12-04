import type { SkillId } from "@glodvaka/domain";
import {
  type GameStoreApi,
  getLevelChanges,
  type LevelChanges,
  type SkillLevelChange,
} from "@/game";

function mergeLevelChanges(
  previous: LevelChanges,
  incoming: LevelChanges,
): LevelChanges {
  const merged: Partial<Record<SkillId, SkillLevelChange>> = {
    ...previous,
  };

  for (const [skillId, change] of Object.entries(incoming)) {
    if (!change) continue;

    const existing = merged[skillId];

    merged[skillId] = {
      previousLevel: existing?.previousLevel ?? change.previousLevel,
      currentLevel: change.currentLevel,
    };
  }

  return merged;
}

export function subscribeToLevelUps(
  store: GameStoreApi,
  onLevelUp: (changes: LevelChanges) => void,
  isVisible: () => boolean = () => true,
): () => void {
  const initial = store.getState();

  let pending: LevelChanges =
    initial.status === "ready"
      ? (initial.offlineReport?.levelChanges ?? {})
      : {};

  return store.subscribe((current, previous) => {
    if (current.status !== "ready" || !current.game) {
      pending = {};
      return;
    }

    const sameGame =
      previous.status === "ready" && previous.game?.id === current.game.id;

    if (!sameGame || !previous.game) {
      pending = current.offlineReport?.levelChanges ?? {};
    } else {
      const changes = getLevelChanges(
        previous.game.character.skills,
        current.game.character.skills,
      );

      pending = mergeLevelChanges(pending, changes);
    }

    if (current.offlineReport || !isVisible()) {
      return;
    }

    if (Object.keys(pending).length === 0) {
      return;
    }

    const changes = pending;
    pending = {};

    try {
      onLevelUp(changes);
    } catch {
      // Celebration failures must never interrupt the game runtime.
    }
  });
}
