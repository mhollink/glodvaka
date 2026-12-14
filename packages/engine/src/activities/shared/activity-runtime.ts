import type { GameContent } from "@glodvaka/content";
import type {
  ActivityDefinition,
  ActivitySession,
  BankStorage,
  Character,
  GameSave,
  WorldNodeDefinition,
} from "@glodvaka/domain";
import { recordQuestActivityProgress } from "../../quests/record-quest-activity-progress";
import type { GameEvent, SimulationResult } from "../../simulation-types";
import {
  type ActivitySummary,
  createActivitySummary,
} from "./activity-summary";

/** Mutable references local to one invocation; domain objects remain immutable. */
export interface ActivityRuntime<
  T extends ActivityDefinition = ActivityDefinition,
> {
  readonly original: GameSave;
  readonly content: GameContent;
  readonly node: WorldNodeDefinition;
  readonly activity: T;
  readonly until: number;
  cursor: number;
  session: ActivitySession;
  character: Character;
  bank: BankStorage;
  randomState: number;
  progressionFlags: GameSave["progressionFlags"];
  readonly summary: ActivitySummary;
  readonly events: GameEvent[];
  terminated?: true;
}

export function createActivityRuntime<T extends ActivityDefinition>(
  state: GameSave,
  content: GameContent,
  node: WorldNodeDefinition,
  activity: T,
  until: number,
): ActivityRuntime<T> {
  const session = state.activeActivity;
  if (
    session?.status !== "running" ||
    session.nodeId !== node.id ||
    session.activityId !== activity.id
  ) {
    throw new Error("No matching active activity session");
  }

  return {
    original: state,
    content,
    node,
    activity,
    until,
    cursor: state.lastSimulatedAt,
    session,
    character: state.character,
    bank: state.bank,
    randomState: state.randomState,
    progressionFlags: state.progressionFlags,
    summary: createActivitySummary(),
    events: [],
  };
}

/** Read the evolving state, not the snapshot at the start of offline progress. */
export function getActivityState(runtime: ActivityRuntime): GameSave {
  return {
    ...runtime.original,
    lastSimulatedAt: runtime.cursor,
    activeActivity: runtime.terminated ? null : runtime.session,
    character: runtime.character,
    bank: runtime.bank,
    randomState: runtime.randomState,
    progressionFlags: runtime.progressionFlags,
  };
}

export function createSimulationResult(
  original: GameSave,
  runtime: ActivityRuntime,
): SimulationResult {
  const state: GameSave = {
    ...original,
    ...getActivityState(runtime),
    lastSimulatedAt: runtime.until,
  };
  return {
    state: recordQuestActivityProgress(state, runtime.content, {
      activityId: runtime.activity.id,
      activityKind: runtime.activity.kind,
      nodeId: runtime.node.id,
      itemsGained: runtime.summary.itemsGained,
      completedActions: runtime.summary.completedActions,
    }),
    events: runtime.events,
    summary: runtime.summary,
  };
}
