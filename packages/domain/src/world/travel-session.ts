import type { TravelProgress } from "../activities/activity-session";

export interface TravelSession {
  readonly destinationId: string;
  readonly elapsedMs: number;
  readonly travel: TravelProgress;
}
