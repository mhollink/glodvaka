import { gameContent } from "@glodvaka/content";
import type { QuestDefinition } from "@glodvaka/domain";
import {
  type PropsWithChildren,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import type { GameStoreApi } from "@/game";
import { QuestCompletedDialog } from "./QuestCompletedDialog";
import { QuestStartedDialog } from "./QuestStartedDialog";
import { QuestCompletionContext } from "./quest-completion-context";
import { createQuestCompletionGate } from "./quest-completion-gate";
import {
  type QuestNotification,
  subscribeToQuestNotifications,
} from "./quest-completion-observer";

type Props = PropsWithChildren<{
  readonly store: GameStoreApi;
}>;

type PendingNotification = QuestNotification & {
  readonly quest: QuestDefinition;
};

export function QuestCompletionNotifications({ store, children }: Props) {
  const [gate] = useState(createQuestCompletionGate);
  const deferred = useSyncExternalStore(gate.subscribe, gate.isDeferred);
  const [pending, setPending] = useState<readonly PendingNotification[]>([]);

  useEffect(() => {
    return subscribeToQuestNotifications(
      store,
      (notifications) => {
        const entries = notifications.flatMap((notification) => {
          const { questId } = notification;
          const quest = Object.hasOwn(gameContent.quests, questId)
            ? gameContent.quests[questId]
            : undefined;
          return quest ? [{ ...notification, quest }] : [];
        });
        if (entries.length > 0) {
          setPending((current) => [...current, ...entries]);
        }
      },
      () => setPending((current) => (current.length ? [] : current)),
    );
  }, [store]);

  const notification = pending[0];
  const dismiss = () => setPending((current) => current.slice(1));

  return (
    <QuestCompletionContext.Provider value={gate}>
      {children}
      {notification &&
        !deferred &&
        (notification.kind === "started" ? (
          <QuestStartedDialog
            key={`started:${notification.questId}`}
            quest={notification.quest}
            onClose={dismiss}
          />
        ) : (
          <QuestCompletedDialog
            key={`completed:${notification.questId}`}
            quest={notification.quest}
            onClose={dismiss}
          />
        ))}
    </QuestCompletionContext.Provider>
  );
}
