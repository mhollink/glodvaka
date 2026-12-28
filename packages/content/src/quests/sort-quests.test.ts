import {
  getCombatLevel,
  type MonsterDefinition,
  type QuestDefinition,
  type QuestObjectiveDefinition,
  type RequirementDefinition,
} from "@glodvaka/domain";
import { describe, expect, it } from "vitest";
import { quests } from "./index";
import { minimalSkillLevel, questComplete } from "./quest-start-requirements";
import { sortQuests } from "./sort-quests";

function quest(
  id: string,
  requirements: readonly RequirementDefinition[] = [],
  objectives: readonly QuestObjectiveDefinition[] = [],
): QuestDefinition {
  return {
    id,
    name: id,
    description: id,
    questPoints: 1,
    startNpcId: "npc",
    completionNpcId: "npc",
    requirements,
    objectives,
    journal: [],
    rewards: {},
  };
}

describe("sortQuests", () => {
  it("interleaves quest chains according to their requirements", () => {
    const first = quest("First", [minimalSkillLevel("mining", 10)]);
    const second = quest("Second", [
      questComplete(first),
      minimalSkillLevel("smithing", 20),
    ]);
    const standalone = quest("Standalone", [minimalSkillLevel("fishing", 15)]);
    const input = Object.freeze([second, standalone, first]);

    expect(sortQuests(input, [])).toEqual([first, standalone, second]);
    expect(input).toEqual([second, standalone, first]);
    expect(sortQuests([...input].reverse(), [])).toEqual([
      first,
      standalone,
      second,
    ]);
  });

  it("inherits the difficulty of all prerequisites transitively", () => {
    const first = quest("Z", [minimalSkillLevel("mining", 30)]);
    const second = quest("Y", [questComplete(first)]);
    const third = quest("A", [questComplete(second)]);
    const other = quest("B", [minimalSkillLevel("smithing", 30)]);
    const early = quest("Early", [minimalSkillLevel("cooking", 10)]);
    const final = quest("Final", [questComplete(third), questComplete(other)]);

    expect(sortQuests([third, second, final, other, first, early], [])).toEqual(
      [early, other, first, second, third, final],
    );
  });

  it("sorts by the highest skill requirement, then by name and ID", () => {
    const first = quest("Z", [
      minimalSkillLevel("mining", 5),
      minimalSkillLevel("smithing", 10),
    ]);
    const second = {
      ...quest("b", [minimalSkillLevel("mining", 15)]),
      name: "A",
    };
    const third = { ...second, id: "c" };
    const fourth = quest("B", [minimalSkillLevel("mining", 15)]);

    expect(sortQuests([fourth, third, second, first], [])).toEqual([
      first,
      second,
      third,
      fourth,
    ]);
  });

  it("uses the highest combat level of the monsters in kill objectives", () => {
    const monster: MonsterDefinition = {
      id: "wolf",
      name: "Wolf",
      combat: {
        attackType: "melee",
        attackIntervalMs: 3000,
        maxHitpoints: 30,
        maxHit: 4,
        accuracy: 0.6,
        defense: { melee: 10, ranged: 10, magic: 10 },
      },
      loot: { kind: "nothing" },
    };
    const level = getCombatLevel(monster.combat);
    const combat = quest(
      "Combat",
      [],
      [
        {
          id: "wolves",
          description: "Defeat wolves",
          kind: "kill-monsters",
          monsterId: monster.id,
          quantity: 50,
        },
      ],
    );
    const early = quest("Early", [minimalSkillLevel("mining", level - 1)]);
    const late = quest("Late", [minimalSkillLevel("mining", level + 1)]);
    const followUp = quest("Follow-up", [questComplete(combat)]);

    expect(sortQuests([late, followUp, combat, early], [monster])).toEqual([
      early,
      combat,
      followUp,
      late,
    ]);
  });

  it("does not treat a not-started condition as a prerequisite", () => {
    const first = quest("First", [
      { kind: "quest-status", questId: "Second", status: "not-started" },
    ]);
    const second = quest("Second", [questComplete(first)]);

    expect(sortQuests([second, first], [])).toEqual([first, second]);
  });

  it("reports missing quest prerequisites", () => {
    const missing = quest("Missing");
    const dependent = quest("Dependent", [questComplete(missing)]);

    expect(() => sortQuests([dependent], [])).toThrow(
      "Quest Dependent requires unknown quest Missing",
    );
  });

  it("reports duplicate quest IDs", () => {
    expect(() => sortQuests([quest("A"), quest("A")], [])).toThrow(
      "duplicate IDs",
    );
  });

  it("reports circular dependencies", () => {
    const a = quest("A", [questComplete(quest("B"))]);
    const b = quest("B", [questComplete(a)]);

    expect(() => sortQuests([a, b], [])).toThrow(
      "Circular quest prerequisites: A, B",
    );
  });

  it("keeps all registered quest prerequisites before their dependents", () => {
    const completed = new Set<string>();
    for (const definition of quests) {
      for (const requirement of definition.requirements ?? []) {
        if (
          requirement.kind === "quest-status" &&
          requirement.status === "completed"
        ) {
          expect(completed.has(requirement.questId)).toBe(true);
        }
      }
      expect(completed.has(definition.id)).toBe(false);
      completed.add(definition.id);
    }
    expect(completed.size).toBe(quests.length);
  });
});
