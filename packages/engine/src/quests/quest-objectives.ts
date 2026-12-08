import {
  countBankItem,
  countInventoryItem,
  type GameSave,
  type ItemQuantity,
  type QuestDefinition,
  type QuestObjectiveDefinition,
} from "@glodvaka/domain";
import { getQuestProgress } from "./quest-status";

export function getQuestDeliveryItems(
  quest: QuestDefinition,
): readonly ItemQuantity[] {
  const quantities = new Map<string, number>();
  for (const objective of quest.objectives) {
    if (objective.kind !== "deliver-items") continue;
    for (const { itemId, quantity } of objective.items) {
      const total = (quantities.get(itemId) ?? 0) + quantity;
      if (
        !Number.isSafeInteger(quantity) ||
        quantity <= 0 ||
        !Number.isSafeInteger(total)
      ) {
        throw new Error(`Invalid quest delivery quantity: ${itemId}`);
      }
      quantities.set(itemId, total);
    }
  }
  return Array.from(quantities, ([itemId, quantity]) => ({ itemId, quantity }));
}

export function getAvailableQuestItemQuantity(
  state: GameSave,
  itemId: string,
): number {
  return (
    countInventoryItem(state.character.backpack, itemId) +
    countBankItem(state.bank, itemId)
  );
}

export function getTrackedObjectiveProgress(
  state: GameSave,
  questId: string,
  objectiveId: string,
): number {
  const ledger = getQuestProgress(state, questId)?.objectiveProgress;
  return ledger && Object.hasOwn(ledger, objectiveId)
    ? (ledger[objectiveId] ?? 0)
    : 0;
}

export function meetsQuestObjectives(
  state: GameSave,
  quest: QuestDefinition,
): boolean {
  if (getQuestProgress(state, quest.id)?.status !== "active") {
    return false;
  }

  return (
    quest.objectives.every((objective) => {
      if (objective.kind === "deliver-items") return true;
      const target = objective.kind === "speak-to-npc" ? 1 : objective.quantity;

      return (
        getTrackedObjectiveProgress(state, quest.id, objective.id) >= target
      );
    }) &&
    getQuestDeliveryItems(quest).every(
      ({ itemId, quantity }) =>
        getAvailableQuestItemQuantity(state, itemId) >= quantity,
    )
  );
}

export interface QuestObjectiveDisplayProgress {
  readonly id: string;
  readonly description: string;
  readonly completed: boolean;
  readonly counter?: {
    readonly current: number;
    readonly target: number;
  };
  readonly items: readonly {
    readonly itemId: string;
    readonly current: number;
    readonly target: number;
  }[];
}

/** Allocate overlapping deliveries in definition order for a truthful journal. */
export function getQuestObjectiveDisplayProgress(
  state: GameSave,
  quest: QuestDefinition,
): readonly QuestObjectiveDisplayProgress[] {
  const progress = getQuestProgress(state, quest.id);
  const allocated = new Map<string, number>();
  function getItems(objective: QuestObjectiveDefinition) {
    if (
      objective.kind === "gather-items" ||
      objective.kind === "produce-items"
    ) {
      return [
        {
          itemId: objective.itemId,
          target: objective.quantity,
          current:
            progress?.status === "completed"
              ? objective.quantity
              : Math.min(
                  objective.quantity,
                  getTrackedObjectiveProgress(state, quest.id, objective.id),
                ),
        },
      ];
    }
    if (objective.kind !== "deliver-items") return [];
    const totals = new Map<string, number>();
    for (const { itemId, quantity } of objective.items) {
      totals.set(itemId, (totals.get(itemId) ?? 0) + quantity);
    }
    return Array.from(totals, ([itemId, quantity]) => {
      const available = Math.max(
        0,
        getAvailableQuestItemQuantity(state, itemId) -
          (allocated.get(itemId) ?? 0),
      );
      const current =
        progress?.status === "completed"
          ? quantity
          : Math.min(quantity, available);
      allocated.set(itemId, (allocated.get(itemId) ?? 0) + current);
      return { itemId, target: quantity, current };
    });
  }
  return quest.objectives.map((objective) => {
    if (
      objective.kind === "kill-monsters" ||
      objective.kind === "speak-to-npc"
    ) {
      const target = objective.kind === "speak-to-npc" ? 1 : objective.quantity;
      const current =
        progress?.status === "completed"
          ? target
          : Math.min(
              target,
              getTrackedObjectiveProgress(state, quest.id, objective.id),
            );

      return {
        id: objective.id,
        description: objective.description,
        completed: current >= target,
        items: [],
        ...(objective.kind === "kill-monsters"
          ? { counter: { current, target } }
          : {}),
      };
    }

    const items = getItems(objective);
    return {
      id: objective.id,
      description: objective.description,
      completed: items.every(({ current, target }) => current >= target),
      items,
    };
  });
}
