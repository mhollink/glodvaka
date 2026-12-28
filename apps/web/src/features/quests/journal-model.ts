import { type GameContent, gameContent } from "@glodvaka/content";
import {
  type GameSave,
  levelForSkill,
  type QuestDefinition,
  type RequirementDefinition,
} from "@glodvaka/domain";
import {
  getQuestStatus,
  isQuestReady,
  meetsRequirement,
  type QuestStageProgress,
} from "@glodvaka/engine";

export type QuestFilter = "all" | "available" | "active" | "completed";
export type RequirementType = "skill-level" | "has-items" | "quest" | "flag";
export type JournalQuestStatus =
  | "locked"
  | "available"
  | "active"
  | "ready"
  | "completed";

interface JournalRequirement {
  readonly label: string;
  readonly type: RequirementType;
  readonly met: boolean;
}

export interface JournalQuestEntry {
  readonly quest: QuestDefinition;
  readonly status: JournalQuestStatus;
  readonly startLocation: string;
  readonly requirements: readonly JournalRequirement[];
}

function requirementType(requirement: RequirementDefinition): RequirementType {
  switch (requirement.kind) {
    case "skill-level":
    case "has-items":
    case "flag":
      return requirement.kind;
    case "quest-ready":
    case "quest-status":
    case "quest-objective-ready":
    case "quest-stage":
      return "quest";
  }
}

function requirementLabel(
  game: GameSave,
  requirement: RequirementDefinition,
  content: GameContent,
): string {
  switch (requirement.kind) {
    case "skill-level": {
      const skill = content.skills[requirement.skillId];
      const level = levelForSkill(game.character.skills, requirement.skillId);
      return `${skill?.name ?? requirement.skillId} level ${requirement.level} (currently ${level})`;
    }
    case "quest-status": {
      if (requirement.description) return requirement.description;

      const name =
        content.quests[requirement.questId]?.name ?? requirement.questId;
      return requirement.status === "completed"
        ? `Complete ${name}`
        : `${name}: ${requirement.status}`;
    }
    case "quest-ready":
      return `Fulfil the objectives of ${content.quests[requirement.questId]?.name ?? requirement.questId}`;
    case "quest-stage":
    case "quest-objective-ready":
      return `Progress ${content.quests[requirement.questId]?.name ?? requirement.questId}`;
    case "flag": {
      const prefix = "quest-loot:";
      const item = requirement.flagId.startsWith(prefix)
        ? content.items[requirement.flagId.slice(prefix.length)]
        : undefined;
      return item ? `Discover ${item.name}` : "Make the required discovery";
    }
    case "has-items":
      return `Obtain ${requirement.items
        .map(
          ({ itemId, quantity }) =>
            `${quantity} × ${content.items[itemId]?.name ?? itemId}`,
        )
        .join(", ")}`;
  }
}

export function getQuestJournalEntry(
  game: GameSave,
  quest: QuestDefinition,
  content: GameContent = gameContent,
): JournalQuestEntry {
  const requirements = (quest.requirements ?? []).map((requirement) => ({
    label: requirementLabel(game, requirement, content),
    type: requirementType(requirement),
    met: meetsRequirement(game, requirement, content),
  }));
  const progress = getQuestStatus(game, quest.id);
  let status: JournalQuestStatus;
  if (progress === "completed") {
    status = "completed";
  } else if (progress === "active") {
    status = isQuestReady(game, quest.id, content) ? "ready" : "active";
  } else {
    status = requirements.every((requirement) => requirement.met)
      ? "available"
      : "locked";
  }
  const npc = content.npcs[quest.startNpcId];
  const node = npc
    ? (content.locations[npc.nodeId] ?? content.sites[npc.nodeId])
    : undefined;
  const region = node ? content.regions[node.regionId] : undefined;
  const startLocation = [
    region?.name,
    node?.name,
    npc?.name ?? quest.startNpcId,
  ]
    .filter(Boolean)
    .join(" / ");
  return { quest, status, startLocation, requirements };
}

/** Resolve a quest deep link independently of the current journal filter. */
export function getSelectedJournalQuest(
  params: URLSearchParams,
  content: GameContent = gameContent,
): QuestDefinition | undefined {
  const questId = params.get("quest");
  return questId && Object.hasOwn(content.quests, questId)
    ? content.quests[questId]
    : undefined;
}

export function withSelectedJournalQuest(
  params: URLSearchParams,
  questId: string | null,
): URLSearchParams {
  const next = new URLSearchParams(params);
  if (questId === null) {
    next.delete("quest");
  } else {
    next.set("quest", questId);
  }
  return next;
}

export function getQuestTravelNpcIds(
  quest: QuestDefinition,
  status: JournalQuestStatus,
  stage?: QuestStageProgress,
): readonly string[] {
  if (status === "available") return [quest.startNpcId];
  if (status === "ready") return [quest.completionNpcId];
  if (status !== "active" || !stage) return [];

  const incompleteIds = new Set(
    stage.objectives
      .filter((objective) => !objective.completed)
      .map((objective) => objective.id),
  );
  const npcIds = new Set<string>();

  for (const objective of quest.objectives) {
    if (!incompleteIds.has(objective.id)) continue;
    if (
      objective.kind === "speak-to-npc" ||
      objective.kind === "deliver-items"
    ) {
      if (objective.npcId !== undefined) npcIds.add(objective.npcId);
    }
  }

  return [...npcIds];
}

export function filterJournalEntries(
  entries: readonly JournalQuestEntry[],
  filter: QuestFilter,
): readonly JournalQuestEntry[] {
  if (filter === "all") return entries;
  return entries.filter(({ status }) =>
    filter === "active"
      ? status === "active" || status === "ready"
      : status === filter,
  );
}

export function getJournalQuests(
  game: GameSave,
  quests: readonly QuestDefinition[],
  filter: QuestFilter,
  content: GameContent = gameContent,
): readonly QuestDefinition[] {
  return filterJournalEntries(
    quests.map((quest) => getQuestJournalEntry(game, quest, content)),
    filter,
  ).map(({ quest }) => quest);
}
