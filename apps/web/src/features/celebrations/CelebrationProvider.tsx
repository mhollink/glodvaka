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
  type Celebration,
  getLevelUpCelebration,
} from "./celebration-intensity";
import {
  type CelebrationPreferences,
  loadCelebrationPreferences,
  saveCelebrationPreferences,
} from "./celebration-preferences";
import { canReplaceCelebration } from "./celebration-presets";
import { CelebrationAnnouncement } from "./components/CelebrationAnnouncement";
import { EmberOverlay } from "./components/EmberOverlay";
import { subscribeToLevelUps } from "./level-up-observer";

type Props = PropsWithChildren<{
  readonly store: GameStoreApi;
}>;

interface ActiveCelebration extends Celebration {
  readonly id: number;
}

export function CelebrationProvider({ store, children }: Props) {
  const [preferences, setPreferences] = useState(loadCelebrationPreferences);

  const preferencesRef = useRef(preferences);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sequence = useRef(0);
  const activeRef = useRef<ActiveCelebration | null>(null);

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
        activeRef.current = null;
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

  const celebrate = useCallback((celebration: Celebration) => {
    const previous = activeRef.current;
    if (
      previous &&
      !canReplaceCelebration(previous.intensity, celebration.intensity)
    )
      return;
    const current = preferencesRef.current;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (current.effects && !reducedMotion) {
      const next = { ...celebration, id: ++sequence.current };
      activeRef.current = next;
      setActive(next);
    }

    if (current.sound && current.volume > 0) {
      try {
        audioRef.current ??= new Audio(levelUpSound);
        const audio = audioRef.current;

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
    if (activeRef.current?.id === id) {
      activeRef.current = null;
      setActive(null);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToLevelUps(
      store,
      (changes) => {
        celebrate(getLevelUpCelebration(changes));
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
        <div key={active.id}>
          <EmberOverlay
            id={active.id}
            intensity={active.intensity}
            onComplete={complete}
          />
          <CelebrationAnnouncement celebration={active} />
        </div>
      )}
    </CelebrationContext.Provider>
  );
}
