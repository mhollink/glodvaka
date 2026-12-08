import { createContext, useContext, useLayoutEffect } from "react";
import type { QuestCompletionGate } from "./quest-completion-gate";

export const QuestCompletionContext = createContext<QuestCompletionGate | null>(
  null,
);

/** Keep notifications deferred for the entire mounted dialogue. */
export function useDeferQuestCompletionNotifications(): void {
  const gate = useContext(QuestCompletionContext);

  useLayoutEffect(() => gate?.defer(), [gate]);
}
