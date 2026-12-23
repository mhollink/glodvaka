import type { QuestDefinition } from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { gameContent } from "../game-content";
import { quests } from "./index";
import { questStartRequirements } from "./quest-start-requirements";

describe("Quest start requirements", () => {
  it("preserves prerequisite quests and skill requirements on dialogue offers", () => {
    const source = gameContent.quests["fuel-for-the-fire"];
    if (!source) throw new Error("Missing quest fixture");
    const quest: QuestDefinition = {
      ...source,
      requirements: [
        { kind: "skill-level", skillId: "foraging", level: 50 },
        {
          kind: "quest-status",
          questId: "the-first-hearth",
          status: "completed",
        },
      ],
    };
    expect(questStartRequirements(quest)).toEqual([
      { kind: "quest-status", questId: quest.id, status: "not-started" },
      ...(quest.requirements ?? []),
    ]);
  });

  it("gates accepting choices with every explicit skill requirement", () => {
    for (const quest of quests) {
      const skillRequirements = (quest.requirements ?? []).filter(
        (requirement) => requirement.kind === "skill-level",
      );
      if (skillRequirements.length === 0) continue;
      const npc = gameContent.npcs[quest.startNpcId];
      if (!npc) throw new Error(`Unknown NPC: ${quest.startNpcId}`);
      for (const node of Object.values(npc.dialogue.nodes)) {
        for (const choice of node.choices) {
          const effects = [
            ...(choice.effects ?? []),
            ...(npc.dialogue.nodes[choice.nextNodeId]?.onEnter ?? []),
          ];
          if (
            !effects.some(
              (effect) =>
                effect.kind === "start-quest" && effect.questId === quest.id,
            )
          )
            continue;
          for (const requirement of skillRequirements) {
            expect(choice.requirements, quest.id).toContainEqual(requirement);
          }
        }
      }
    }
  });
});
