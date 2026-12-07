import type { GameStoreApi } from "@/game";

export interface QuestNotification {
  readonly questId: string;
  readonly kind: "started" | "completed";
}

/** Observe quest lifecycle transitions, not existing progression on load. */
export function subscribeToQuestNotifications(
  store: GameStoreApi,
  onNotifications: (notifications: readonly QuestNotification[]) => void,
  onReset: () => void,
): () => void {
  return store.subscribe((current, previous) => {
    if (
      current.status !== "ready" ||
      previous.status !== "ready" ||
      !current.game ||
      !previous.game ||
      current.game.id !== previous.game.id
    ) {
      onReset();
      return;
    }

    const previousQuests = previous.game.quests;
    const currentQuests = current.game.quests;
    if (previousQuests === currentQuests) return;

    const notifications: QuestNotification[] = [];
    for (const [questId, progress] of Object.entries(currentQuests)) {
      const previousStatus = Object.hasOwn(previousQuests, questId)
        ? previousQuests[questId]?.status
        : undefined;

      if (progress?.status === "active" && previousStatus === undefined) {
        notifications.push({ questId, kind: "started" });
      } else if (
        progress?.status === "completed" &&
        previousStatus !== "completed"
      ) {
        notifications.push({ questId, kind: "completed" });
      }
    }

    if (notifications.length > 0) onNotifications(notifications);
  });
}
