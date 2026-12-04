export interface CelebrationPreferences {
  readonly effects: boolean;
  readonly sound: boolean;
  readonly volume: number;
}

const STORAGE_KEY = "glodvaka:celebration-preferences";

const DEFAULT_PREFERENCES: CelebrationPreferences = {
  effects: true,
  sound: true,
  volume: 20,
};

export function loadCelebrationPreferences(): CelebrationPreferences {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return DEFAULT_PREFERENCES;

    const parsed: unknown = JSON.parse(stored);

    if (typeof parsed !== "object" || parsed === null) {
      return DEFAULT_PREFERENCES;
    }

    return {
      effects:
        "effects" in parsed && typeof parsed.effects === "boolean"
          ? parsed.effects
          : DEFAULT_PREFERENCES.effects,

      sound:
        "sound" in parsed && typeof parsed.sound === "boolean"
          ? parsed.sound
          : DEFAULT_PREFERENCES.sound,

      volume:
        "volume" in parsed &&
        typeof parsed.volume === "number" &&
        Number.isFinite(parsed.volume)
          ? Math.max(0, Math.min(100, parsed.volume))
          : DEFAULT_PREFERENCES.volume,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function saveCelebrationPreferences(
  preferences: CelebrationPreferences,
): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // Preferences remain available for the current session.
  }
}
