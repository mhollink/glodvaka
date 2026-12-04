import {
  type PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import levelUpSound from "@/assets/audio/level-up.ogg?url";
import type { GameStoreApi } from "@/game";
import { CelebrationContext } from "./celebration-context";
import {
  type CelebrationIntensity,
  getCelebrationIntensity,
} from "./celebration-intensity";
import {
  type CelebrationPreferences,
  loadCelebrationPreferences,
  saveCelebrationPreferences,
} from "./celebration-preferences";
import { EmberOverlay } from "./components/EmberOverlay";
import { subscribeToLevelUps } from "./level-up-observer";

type Props = PropsWithChildren<{
  readonly store: GameStoreApi;
}>;

interface ActiveCelebration {
  readonly id: number;
  readonly intensity: CelebrationIntensity;
}

export function CelebrationProvider({ store, children }: Props) {
  const [preferences, setPreferences] = useState(loadCelebrationPreferences);

  const preferencesRef = useRef(preferences);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sequence = useRef(0);

  const [active, setActive] = useState<ActiveCelebration | null>(null);

  const updatePreferences = useCallback(
    (patch: Partial<CelebrationPreferences>) => {
      const updated = {
        ...preferencesRef.current,
        ...patch,
      };

      preferencesRef.current = updated;

      setPreferences(updated);
      saveCelebrationPreferences(updated);

      if (!updated.effects) {
        setActive(null);
      }

      if (audioRef.current) {
        audioRef.current.volume = updated.volume / 100;

        if (!updated.sound) {
          audioRef.current.pause();
        }
      }
    },
    [],
  );

  const celebrate = useCallback((intensity: CelebrationIntensity) => {
    const current = preferencesRef.current;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (current.effects && !reducedMotion) {
      setActive({
        id: ++sequence.current,
        intensity,
      });
    }

    if (current.sound && current.volume > 0) {
      try {
        const audio = (audioRef.current ??= new Audio(levelUpSound));

        audio.volume = current.volume / 100;
        audio.currentTime = 0;

        void audio.play().catch(() => {
          // Playback may be blocked by browser autoplay policies.
        });
      } catch {
        // Audio failures must not prevent celebrations.
      }
    }
  }, []);

  const complete = useCallback((id: number) => {
    setActive((current) => (current?.id === id ? null : current));
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToLevelUps(
      store,
      (changes) => {
        celebrate(getCelebrationIntensity(changes));
      },
      () => document.visibilityState === "visible",
    );

    return () => {
      unsubscribe();

      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [store, celebrate]);

  const context = useMemo(
    () => ({
      preferences,
      updatePreferences,
      celebrate,
    }),
    [preferences, updatePreferences, celebrate],
  );

  return (
    <CelebrationContext.Provider value={context}>
      {children}

      {active && (
        <EmberOverlay
          key={active.id}
          id={active.id}
          intensity={active.intensity}
          onComplete={complete}
        />
      )}
    </CelebrationContext.Provider>
  );
}
