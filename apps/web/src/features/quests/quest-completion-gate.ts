/** Runtime-only presentation gate. Each blocker owns its own release callback. */
export function createQuestCompletionGate() {
  const blockers = new Set<symbol>();
  const listeners = new Set<() => void>();

  function notify(): void {
    for (const listener of listeners) listener();
  }

  function isDeferred(): boolean {
    return blockers.size > 0;
  }

  function subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  function defer(): () => void {
    const token = Symbol();
    const wasDeferred = isDeferred();
    blockers.add(token);
    if (!wasDeferred) notify();

    return () => {
      if (blockers.delete(token) && !isDeferred()) notify();
    };
  }

  return { isDeferred, subscribe, defer };
}

export type QuestCompletionGate = ReturnType<typeof createQuestCompletionGate>;
