import { usePostHog } from "@posthog/react";
import { useEffect, useRef } from "react";
import { captureEvent } from "./posthog";

export function useScreenView(
  screen?: string,
  skillId?: string,
  regionId?: string,
  nodeId?: string,
  view?: string,
): void {
  const posthog = usePostHog();
  const previous = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!screen) return;

    const key = JSON.stringify([screen, skillId, regionId, nodeId, view]);
    if (previous.current === key) return;
    previous.current = key;

    captureEvent(
      {
        name: "screen_viewed",
        properties: { screen, skillId, regionId, nodeId, view },
      },
      posthog,
    );
  }, [posthog, screen, skillId, regionId, nodeId, view]);
}
