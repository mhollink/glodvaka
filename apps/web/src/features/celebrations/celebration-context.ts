import { createContext, useContext } from "react";
import type { CelebrationIntensity } from "./celebration-intensity";
import type { CelebrationPreferences } from "./celebration-preferences";

export interface CelebrationContextValue {
  readonly preferences: CelebrationPreferences;

  updatePreferences(preferences: Partial<CelebrationPreferences>): void;

  celebrate(intensity: CelebrationIntensity): void;
}

export const CelebrationContext = createContext<CelebrationContextValue | null>(
  null,
);

export function useCelebration(): CelebrationContextValue {
  const context = useContext(CelebrationContext);

  if (!context) {
    throw new Error(
      "useCelebration must be used within a CelebrationProvider.",
    );
  }

  return context;
}
