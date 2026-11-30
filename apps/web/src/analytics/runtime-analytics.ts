import type { GameSave } from "@glodvaka/domain";
import type { GameCommand, SimulationResult } from "@glodvaka/engine";
import { MIN_OFFLINE_DURATION_MS } from "@/game/runtime/runtime-config";
import {
  type ActivitySource,
  type AnalyticsEvent,
  type AnalyticsSink,
  activityProperties,
  commandEvents,
  simulationEvents,
} from "./events";

const PROGRESS_INTERVAL_MS = 5 * 60_000;

interface Progress {
  readonly key: string;
  readonly properties: ReturnType<typeof activityProperties>;
  elapsedMs: number;
  completedActions: number;
  bankTrips: number;
  foodConsumed: number;
}

export function createRuntimeAnalytics(sink?: AnalyticsSink) {
  let pending: Progress | undefined;

  function safely(action: () => void): void {
    try {
      if (!sink?.enabled()) {
        pending = undefined;
        return;
      }

      action();
    } catch {
      // Analytics failures must never affect gameplay or persistence.
    }
  }

  function emit(event: AnalyticsEvent): void {
    try {
      sink?.capture(event);
    } catch {
      // A failed capture must not prevent subsequent captures or gameplay.
    }
  }

  function flushPending(offline = false): void {
    const progress = pending;
    pending = undefined;
    if (!progress) return;

    emit({
      name: "activity_progressed",
      properties: {
        ...progress.properties,
        selectedSeconds: progress.elapsedMs / 1000,
        completedActions: progress.completedActions,
        bankTrips: progress.bankTrips,
        foodConsumed: progress.properties.combatStyle
          ? progress.foodConsumed
          : undefined,
        offline,
      },
    });
  }

  function record(
    before: GameSave,
    result: SimulationResult,
    offline: boolean,
  ): void {
    const session = before.activeActivity;
    if (session?.status !== "running") return;

    const terminal = result.events.find(
      (event) =>
        event.activityId === session.activityId &&
        event.nodeId === session.nodeId,
    );
    const elapsedMs = Math.max(
      0,
      Math.min(result.state.lastSimulatedAt, terminal?.timestamp ?? Infinity) -
        before.lastSimulatedAt,
    );
    const foodConsumed = session.food
      ? (result.summary.itemsConsumed[session.food.itemId] ?? 0)
      : 0;

    if (
      elapsedMs === 0 &&
      result.summary.completedActions === 0 &&
      result.summary.bankTrips === 0 &&
      foodConsumed === 0
    ) {
      if (terminal) flushPending();
      return;
    }

    const properties = activityProperties(session);
    const key = JSON.stringify(properties);

    if (pending && (pending.key !== key || offline)) flushPending();
    pending ??= {
      key,
      properties,
      elapsedMs: 0,
      completedActions: 0,
      bankTrips: 0,
      foodConsumed: 0,
    };
    pending.elapsedMs += elapsedMs;
    pending.completedActions += result.summary.completedActions;
    pending.bankTrips += result.summary.bankTrips;
    pending.foodConsumed += foodConsumed;

    if (offline || terminal || pending.elapsedMs >= PROGRESS_INTERVAL_MS) {
      flushPending(offline);
    }
  }

  function recordRegion(before: GameSave, result: SimulationResult): void {
    const previousNodeId = before.character.nodeId;
    const nodeId = result.state.character.nodeId;
    if (previousNodeId === nodeId) return;

    const previousRegionId = sink?.regionForNode?.(previousNodeId);
    const regionId = sink?.regionForNode?.(nodeId);
    if (!previousRegionId || !regionId || previousRegionId === regionId) return;

    emit({
      name: "region_entered",
      properties: { previousRegionId, regionId, nodeId },
    });
  }

  return {
    advance(
      before: GameSave,
      result: SimulationResult,
      source?: "load" | "resume",
      until = result.state.lastSimulatedAt,
    ): void {
      safely(() => {
        const awayMs = Math.max(0, until - before.lastSimulatedAt);
        const simulatedMs = Math.max(
          0,
          result.state.lastSimulatedAt - before.lastSimulatedAt,
        );
        const offline =
          source !== undefined && awayMs >= MIN_OFFLINE_DURATION_MS;

        record(before, result, offline);

        if (offline) {
          emit({
            name: "offline_progress_applied",
            properties: {
              source,
              awaySeconds: awayMs / 1000,
              simulatedSeconds: simulatedMs / 1000,
              ...(before.activeActivity
                ? activityProperties(before.activeActivity)
                : {}),
              hadActiveActivity: before.activeActivity?.status === "running",
              completedActions: result.summary.completedActions,
              bankTrips: result.summary.bankTrips,
              defeated: result.events.some(
                (event) => event.type === "PLAYER_DEFEATED",
              ),
            },
          });
        }

        for (const event of simulationEvents(result)) emit(event);
        recordRegion(before, result);
      });
    },

    command(
      before: GameSave,
      command: GameCommand,
      result: SimulationResult,
      source?: ActivitySource,
    ): void {
      safely(() => {
        // Command results include simulation of the previous activity up to the
        // command timestamp. Attribute that progress before recording a switch.
        record(before, result, false);
        const events = commandEvents(before, command, result, source);
        if (
          events.some(
            (event) =>
              event.name === "activity_started" ||
              event.name === "activity_ended",
          )
        ) {
          flushPending();
        }
        for (const event of events) emit(event);
        recordRegion(before, result);
      });
    },

    flush(): void {
      safely(() => flushPending());
    },
  };
}
