import type {
  DialogueDefinition,
  RequirementDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { catchBream } from "../activities/gathering/fishing/catch-bream";
import { mineCopper } from "../activities/gathering/mining/mine-copper";
import { chopBirch } from "../activities/gathering/woodcutting/chop-birch";
import { cookBreamOnHearthbread } from "../activities/production/cooking/cook-bream-on-hearthbread";
import { oldRod } from "../items/old-rod";
import { wornHatchet } from "../items/worn-hatchet";
import { wornPickaxe } from "../items/worn-pickaxe";
import { astridDialogue } from "../npcs/goldvale/astrid/dialogue";
import { bjarneDialogue } from "../npcs/goldvale/bjarne/dialogue";
import { eddaDialogue } from "../npcs/goldvale/edda/dialogue";
import { eirikrDialogue } from "../npcs/goldvale/eirik/dialogue";
import { gormDialogue } from "../npcs/goldvale/gorm/dialogue";
import { leifDialogue } from "../npcs/goldvale/leif/dialogue";
import { ragnarDialogue } from "../npcs/goldvale/ragnar/dialogue";
import { torstenDialogue } from "../npcs/goldvale/torsten/dialogue";
import {
  questStartRequirements,
} from "./quest-start-requirements";
import { tutorialQuests } from "./tutorials";
import { toolsOfTheTrade } from "./tutorials/003-tools-of-the-trade";
import { aFishermansTale } from "./tutorials/005-a-fishermans-tale";
import { moreThanMorsel } from "./tutorials/006-more-than-morsel";

const dialogues: Readonly<Record<string, DialogueDefinition>> = {
  astrid: astridDialogue,
  bjarne: bjarneDialogue,
  edda: eddaDialogue,
  eirikr: eirikrDialogue,
  gorm: gormDialogue,
  leif: leifDialogue,
  ragnar: ragnarDialogue,
  torsten: torstenDialogue,
};

describe("Beginner quests", () => {
  it("has reachable start and completion choices for every tutorial", () => {
    for (const quest of tutorialQuests) {
      const dialogue = dialogues[quest.startNpcId];
      if (!dialogue) throw new Error(`Missing dialogue: ${quest.startNpcId}`);
      const reachable = new Set([dialogue.entryNodeId]);
      const pending = [dialogue.entryNodeId];
      let starts = 0;
      let completions = 0;
      while (pending.length > 0) {
        const nodeId = pending.pop();
        if (!nodeId) continue;
        const node = dialogue.nodes[nodeId];
        if (!node) throw new Error(`Missing node: ${nodeId}`);
        for (const choice of node.choices) {
          const target = dialogue.nodes[choice.nextNodeId];
          if (!target) throw new Error(`Missing node: ${choice.nextNodeId}`);
          if (!reachable.has(choice.nextNodeId)) {
            reachable.add(choice.nextNodeId);
            pending.push(choice.nextNodeId);
          }
          const effects = [
            ...(choice.effects ?? []),
            ...(target.onEnter ?? []),
          ];
          for (const effect of effects) {
            if (effect.kind === "start-quest" && effect.questId === quest.id) {
              starts++;
              for (const requirement of questStartRequirements(quest)) {
                expect(choice.requirements, quest.id).toContainEqual(
                  requirement,
                );
              }
            }
            if (
              effect.kind === "complete-quest" &&
              effect.questId === quest.id
            ) {
              completions++;
              expect(choice.requirements, quest.id).toContainEqual({
                kind: "quest-ready",
                questId: quest.id,
              });
            }
          }
        }
      }
      expect(starts, quest.id).toBeGreaterThan(0);
      expect(completions, quest.id).toBeGreaterThan(0);
    }
  });

  it("gifts each starter tool on a gated path, never on a repeatable advice path", () => {
    const cases: ReadonlyArray<{
      dialogue: DialogueDefinition;
      itemId: string;
      requirements: readonly RequirementDefinition[];
    }> = [
      {
        dialogue: eirikrDialogue,
        itemId: wornHatchet.id,
        requirements: [
          {
            kind: "quest-stage",
            questId: "fuel-for-the-fire",
            stageId: "getting-ready",
          },
        ],
      },
      {
        dialogue: eirikrDialogue,
        itemId: wornPickaxe.id,
        requirements: questStartRequirements(toolsOfTheTrade),
      },
      {
        dialogue: leifDialogue,
        itemId: oldRod.id,
        requirements: questStartRequirements(aFishermansTale),
      },
    ];
    for (const { dialogue, itemId, requirements } of cases) {
      const giftNodes = Object.entries(dialogue.nodes).filter(([, node]) =>
        node.onEnter?.some(
          (effect) => effect.kind === "give-item" && effect.itemId === itemId,
        ),
      );
      expect(giftNodes, itemId).toHaveLength(1);
      const entry = giftNodes[0];
      if (!entry) throw new Error(`Missing gift: ${itemId}`);
      const [giftNodeId, giftNode] = entry;
      expect(giftNode.onEnter, itemId).toContainEqual({
        kind: "give-item",
        itemId,
        quantity: 1,
      });
      // The quest or stage advances on the same entry as the gift.
      expect(
        giftNode.onEnter?.some(
          (effect) =>
            effect.kind === "start-quest" ||
            effect.kind === "complete-objective",
        ),
      ).toBe(true);
      const entrances = Object.values(dialogue.nodes)
        .flatMap((node) => node.choices)
        .filter((choice) => choice.nextNodeId === giftNodeId);
      expect(entrances.length, itemId).toBeGreaterThan(0);
      for (const choice of entrances) {
        for (const requirement of requirements) {
          expect(choice.requirements, itemId).toContainEqual(requirement);
        }
      }
    }
  });

  it("provides tools compatible with the beginner gathering activities", () => {
    for (const [item, activity] of [
      [wornHatchet, chopBirch],
      [wornPickaxe, mineCopper],
      [oldRod, catchBream],
    ] as const) {
      expect(item.equipment.toolType).toBe(activity.requiredTool);
      expect(item.equipment.skillId).toBe(activity.skillId);
      expect(item.equipment.tier).toBe(0);
      expect(item.equipment.requirements).toEqual([
        { skillId: activity.skillId, level: 1 },
      ]);
    }
  });

  it("uses the hearthbread recipe and lets the player retain the meals", () => {
    expect(moreThanMorsel.startNpcId).toBe("bjarne");
    expect(moreThanMorsel.completionNpcId).toBe("bjarne");
    expect(
      moreThanMorsel.objectives.map((objective) => objective.kind),
    ).toEqual(["gather-items", "produce-items"]);
    const ingredients = cookBreamOnHearthbread.inputs;
    const berries = ingredients.find(
      (input) => input.itemId === "elderberries",
    );
    const recipe = moreThanMorsel.objectives.find(
      (objective) => objective.activityId === cookBreamOnHearthbread.id,
    );
    expect(recipe?.kind).toBe("produce-items");
    expect(recipe?.itemId).toBe("bream-on-hearthbread");
    expect(recipe?.quantity).toBe(10);
    expect(moreThanMorsel.objectives[0]?.quantity).toBe(
      (berries?.quantity ?? 0) * (recipe?.quantity ?? 0),
    );
  });
});
