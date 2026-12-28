/** Relative effort and significance, not a skill or combat level requirement. */
export const QuestWeight = {
  Minor: 1,
  Standard: 2,
  Substantial: 3,
  Major: 4,
  Epic: 5,
} as const;

export type QuestWeight = (typeof QuestWeight)[keyof typeof QuestWeight];
