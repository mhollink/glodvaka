import {
  type EffectDefinition,
  type LootNode,
  QuestWeight,
  type RequirementDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { gameContent } from "../game-content";
import { quests } from "./index";

function positiveInteger(value: number, label: string): void {
  expect(Number.isSafeInteger(value) && value > 0, label).toBe(true);
}

function canDrop(
  loot: LootNode,
  itemId: string,
  seen = new Set<string>(),
): boolean {
  switch (loot.kind) {
    case "quest-item":
      return loot.itemId === itemId;
    case "nothing":
    case "currency":
      return false;
    case "fixed":
      return loot.drops.some((drop) => drop.itemId === itemId);
    case "conditional":
      return (
        canDrop(loot.success, itemId, seen) ||
        canDrop(loot.failure, itemId, seen)
      );
    case "all":
      return loot.rewards.some((reward) => canDrop(reward, itemId, seen));
    case "weighted":
      return loot.entries.some((entry) => canDrop(entry.reward, itemId, seen));
    case "table": {
      const table = gameContent.lootTables[loot.tableId];
      return (
        table !== undefined &&
        !seen.has(loot.tableId) &&
        canDrop(table, itemId, new Set([...seen, loot.tableId]))
      );
    }
  }
}

function validateRequirement(requirement: RequirementDefinition): void {
  switch (requirement.kind) {
    case "flag":
      expect(requirement.flagId.trim()).not.toBe("");
      return;

    case "quest-status":
    case "quest-ready":
      expect(
        gameContent.quests[requirement.questId],
        `${requirement.questId}`,
      ).toBeDefined();
      return;
    case "quest-stage":
      expect(
        gameContent.quests[requirement.questId]?.stages?.some(
          (stage) => stage.id === requirement.stageId,
        ),
      ).toBe(true);
      return;
    case "quest-objective-ready": {
      const objective = gameContent.quests[
        requirement.questId
      ]?.objectives.find((entry) => entry.id === requirement.objectiveId);
      expect(
        objective?.kind === "speak-to-npc" ||
          (objective?.kind === "deliver-items" &&
            objective.npcId !== undefined),
      ).toBe(true);
      return;
    }

    case "skill-level":
      expect(gameContent.skills[requirement.skillId]).toBeDefined();

      expect(Number.isInteger(requirement.level)).toBe(true);
      expect(requirement.level).toBeGreaterThanOrEqual(1);
      expect(requirement.level).toBeLessThanOrEqual(99);
      return;

    case "has-items": {
      expect(requirement.items.length).toBeGreaterThan(0);

      const ids = requirement.items.map(({ itemId }) => itemId);

      expect(new Set(ids).size).toBe(ids.length);

      for (const { itemId, quantity } of requirement.items) {
        expect(gameContent.items[itemId]).toBeDefined();
        positiveInteger(quantity, itemId);
      }
    }
  }
}

function validateEffect(effect: EffectDefinition, npcId: string): void {
  if (effect.kind === "set-flag" || effect.kind === "give-item") return;
  const quest = gameContent.quests[effect.questId];
  expect(quest, effect.questId).toBeDefined();
  switch (effect.kind) {
    case "start-quest":
      expect(quest?.startNpcId).toBe(npcId);
      return;
    case "complete-quest":
      expect(quest?.completionNpcId).toBe(npcId);
      return;
    case "complete-objective": {
      const objective = quest?.objectives.find(
        (entry) => entry.id === effect.objectiveId,
      );
      expect(
        objective?.kind === "speak-to-npc" ||
          (objective?.kind === "deliver-items" &&
            objective.npcId !== undefined),
        effect.objectiveId,
      ).toBe(true);
      if (
        objective?.kind === "speak-to-npc" ||
        objective?.kind === "deliver-items"
      ) {
        expect(objective.npcId).toBe(npcId);
      }
    }
  }
}

describe("Quest content", () => {
  it("has unique quest identifiers and valid NPC references", () => {
    expect(new Set(quests.map((quest) => quest.id)).size).toBe(quests.length);
    for (const [id, quest] of Object.entries(gameContent.quests)) {
      expect(id).toBe(quest.id);
      expect(id.trim()).not.toBe("");
      expect(quest.name.trim(), id).not.toBe("");
      expect(quest.description.trim(), id).not.toBe("");
      expect(Object.values(QuestWeight), id).toContain(quest.questPoints);
      expect(gameContent.npcs[quest.startNpcId], id).toBeDefined();
      expect(gameContent.npcs[quest.completionNpcId], id).toBeDefined();
      expect(quest.objectives.length, id).toBeGreaterThan(0);
      expect(
        new Set(quest.objectives.map((objective) => objective.id)).size,
        id,
      ).toBe(quest.objectives.length);
      if (quest.stages) {
        expect(quest.stages.length, id).toBeGreaterThan(0);
        expect(new Set(quest.stages.map((stage) => stage.id)).size, id).toBe(
          quest.stages.length,
        );
        const stageObjectives = quest.stages.flatMap((stage) => {
          expect(stage.objectiveIds.length, stage.id).toBeGreaterThan(0);
          return stage.objectiveIds;
        });
        expect([...stageObjectives].sort(), id).toEqual(
          quest.objectives.map((objective) => objective.id).sort(),
        );
        for (const stage of quest.stages.slice(0, -1)) {
          for (const objectiveId of stage.objectiveIds) {
            const objective = quest.objectives.find(
              (entry) => entry.id === objectiveId,
            );
            if (objective?.kind === "deliver-items") {
              expect(objective.npcId, objectiveId).toBeDefined();
            }
          }
        }
      }
      for (const requirement of quest.requirements ?? [])
        validateRequirement(requirement);
      if (quest.rewards.coins !== undefined)
        expect(
          Number.isSafeInteger(quest.rewards.coins) && quest.rewards.coins >= 0,
          id,
        ).toBe(true);
      const rewardSkills = (quest.rewards.experience ?? []).map(
        (reward) => reward.skillId,
      );
      expect(new Set(rewardSkills).size, id).toBe(rewardSkills.length);
      for (const reward of quest.rewards.experience ?? []) {
        expect(gameContent.skills[reward.skillId], id).toBeDefined();
        positiveInteger(reward.amount, id);
      }
    }
  });

  it("references actual activities, locations and obtainable items", () => {
    for (const quest of quests) {
      for (const objective of quest.objectives) {
        const label = `${quest.id}:${objective.id}`;
        expect(objective.id.trim(), label).not.toBe("");
        expect(objective.description.trim(), label).not.toBe("");
        if (objective.kind === "deliver-items") {
          if (objective.npcId !== undefined)
            expect(gameContent.npcs[objective.npcId], label).toBeDefined();
          expect(objective.items.length, label).toBeGreaterThan(0);
          for (const item of objective.items) {
            expect(gameContent.items[item.itemId], label).toBeDefined();
            positiveInteger(item.quantity, label);
          }
          continue;
        }
        if (objective.kind === "speak-to-npc") {
          expect(gameContent.npcs[objective.npcId], label).toBeDefined();
          continue;
        }
        if (objective.kind === "kill-monsters") {
          expect(
            gameContent.monsters[objective.monsterId],
            label,
          ).toBeDefined();
          positiveInteger(objective.quantity, label);
          expect(
            Object.values(gameContent.sites).some((site) =>
              site.activityIds.some((activityId) => {
                const activity = gameContent.activities[activityId];
                return (
                  activity?.kind === "combat" &&
                  activity.monsterId === objective.monsterId
                );
              }),
            ),
            label,
          ).toBe(true);
          continue;
        }
        positiveInteger(objective.quantity, label);
        expect(gameContent.items[objective.itemId], label).toBeDefined();
        const activity = gameContent.activities[objective.activityId];
        expect(activity, label).toBeDefined();
        if (activity?.kind === "gathering") {
          expect(objective.kind, label).toBe("gather-items");
          expect(canDrop(activity.rewards, objective.itemId), label).toBe(true);
          const sites =
            objective.nodeId === undefined
              ? Object.values(gameContent.sites)
              : [gameContent.sites[objective.nodeId]];
          expect(
            sites.some((site) => site?.activityIds.includes(activity.id)),
            label,
          ).toBe(true);
        } else if (activity?.kind === "production") {
          expect(objective.kind, label).toBe("produce-items");
          expect(
            activity.outputs.some((item) => item.itemId === objective.itemId),
            label,
          ).toBe(true);
          const locations =
            objective.nodeId === undefined
              ? Object.values(gameContent.locations)
              : [gameContent.locations[objective.nodeId]];
          expect(
            locations.some((location) =>
              activity.requiredFacility.every((facility) =>
                location?.facilities?.includes(facility),
              ),
            ),
            label,
          ).toBe(true);
        } else {
          throw new Error(`Unsupported objective activity: ${label}`);
        }
      }
      for (const reward of quest.rewards.items ?? []) {
        expect(
          gameContent.items[reward.itemId],
          `${quest.id} has invalid reward ${reward.itemId}`,
        ).toBeDefined();
        positiveInteger(
          reward.quantity,
          `${quest.id}:${reward.itemId} has invalid quantity of ${reward.quantity}`,
        );
      }
    }
  });

  it("validates all quest references in dialogue and verifies each quest can start and complete", () => {
    const starts = new Set<string>();
    const completions = new Set<string>();
    const dialogueObjectives = new Set<string>();
    for (const npc of Object.values(gameContent.npcs)) {
      for (const node of Object.values(npc.dialogue.nodes)) {
        const effects = [
          ...(node.onEnter ?? []),
          ...node.choices.flatMap((choice) => choice.effects ?? []),
        ];
        for (const choice of node.choices)
          for (const requirement of choice.requirements ?? [])
            validateRequirement(requirement);
        for (const effect of effects) {
          validateEffect(effect, npc.id);
          if (effect.kind === "start-quest") starts.add(effect.questId);
          if (effect.kind === "complete-quest") completions.add(effect.questId);
          if (effect.kind === "complete-objective") {
            dialogueObjectives.add(
              JSON.stringify([effect.questId, effect.objectiveId]),
            );
          }
        }
      }
    }
    for (const quest of quests) {
      expect(starts.has(quest.id), quest.id).toBe(true);
      expect(completions.has(quest.id), quest.id).toBe(true);
      for (const objective of quest.objectives) {
        if (
          objective.kind === "speak-to-npc" ||
          (objective.kind === "deliver-items" && objective.npcId !== undefined)
        ) {
          expect(
            dialogueObjectives.has(JSON.stringify([quest.id, objective.id])),
            `${quest.id}:${objective.id} has no dialogue completion effect`,
          ).toBe(true);
        }
      }
    }
  });
});
