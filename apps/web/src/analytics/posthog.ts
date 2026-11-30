import { gameContent } from "@glodvaka/content";
import posthog from "posthog-js";
import {
  ANALYTICS_EVENT_NAMES,
  type AnalyticsEvent,
  type AnalyticsSink,
} from "./events";

const projectToken = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN;
export const analyticsAvailable = Boolean(import.meta.env.PROD && projectToken);
const allowedEvents = new Set<string>(ANALYTICS_EVENT_NAMES);
const combatSkills: Readonly<Record<string, string>> = {
  controlled: "attack",
  aggressive: "strength",
  defensive: "defense",
};

export function initializeAnalytics(): void {
  if (!analyticsAvailable || !projectToken) return;

  try {
    posthog.init(projectToken, {
      api_host: import.meta.env.VITE_POSTHOG_HOST || "https://eu.i.posthog.com",
      defaults: "2026-08-30",
      autocapture: false,
      capture_pageview: false,
      capture_pageleave: false,
      capture_dead_clicks: false,
      capture_heatmaps: false,
      capture_performance: false,
      disable_session_recording: true,
      disable_surveys: true,
      disable_web_experiments: true,
      advanced_disable_flags: true,
      cookieless_mode: "always",
      person_profiles: "never",
      opt_out_capturing_by_default: false,
      opt_out_persistence_by_default: true,
      save_campaign_params: false,
      save_referrer: false,
      before_send: (event) =>
        event && analyticsEnabled() && allowedEvents.has(event.event)
          ? event
          : null,
    });
  } catch {
    // The game can run without analytics.
  }
}

export function analyticsEnabled(): boolean {
  return (
    analyticsAvailable && localStorage.getItem("analytics-disabled") !== "true"
  );
}

export function setAnalyticsEnabled(enabled: boolean): void {
  if (enabled) {
    localStorage.removeItem("analytics-disabled");
  } else {
    localStorage.setItem("analytics-disabled", "true");
  }
}

function regionForNode(nodeId: string): string | undefined {
  return (gameContent.locations[nodeId] ?? gameContent.sites[nodeId])?.regionId;
}

export function captureEvent(event: AnalyticsEvent, client = posthog): void {
  try {
    if (!analyticsEnabled()) return;

    const { activityId, nodeId, combatStyle } = event.properties;
    const activity =
      typeof activityId === "string"
        ? gameContent.activities[activityId]
        : undefined;
    const regionId =
      typeof nodeId === "string" ? regionForNode(nodeId) : undefined;
    const skillId =
      activity?.kind === "combat"
        ? combatSkills[String(combatStyle)]
        : activity?.skillId;

    client.capture(event.name, {
      ...(activity ? { category: activity.kind, skillId } : {}),
      ...(activity?.kind === "combat" ? { monsterId: activity.monsterId } : {}),
      ...(regionId ? { regionId } : {}),
      ...event.properties,
    });
  } catch {
    // Analytics must not interrupt gameplay.
  }
}

export const analyticsSink: AnalyticsSink = {
  enabled: analyticsEnabled,
  capture: captureEvent,
  regionForNode,
};
