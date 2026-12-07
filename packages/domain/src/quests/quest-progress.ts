export type QuestStatus = "not-started" | "active" | "completed";

export type QuestObjectiveProgress = Readonly<Partial<Record<string, number>>>;

interface BaseQuestProgress {
  readonly startedAt: number;
  readonly objectiveProgress: QuestObjectiveProgress;
}

export type QuestProgress = BaseQuestProgress &
  (
    | { readonly status: "active"; readonly completedAt?: never }
    | { readonly status: "completed"; readonly completedAt: number }
  );

export type QuestProgression = Readonly<Partial<Record<string, QuestProgress>>>;
