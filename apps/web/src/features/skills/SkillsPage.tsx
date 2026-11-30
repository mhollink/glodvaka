import { gameContent } from "@glodvaka/content";
import type { CombatStyle } from "@glodvaka/domain";
import Box from "@mui/material/Box";
import { usePostHog } from "@posthog/react";
import { useMemo } from "react";
import { Navigate, useParams } from "react-router";
import { createActivityCatalog } from "@/features/activities/activity-catalog";
import { selectActiveActivity, selectNodeId, useGameStore } from "@/game";
import { SkillNavigation } from "./components/SkillNavigation";
import { SkillOverview } from "./components/SkillOverview";

export function SkillsPage() {
  const { skillId } = useParams();
  const nodeId = useGameStore(selectNodeId);
  const activitySession = useGameStore(selectActiveActivity);
  const posthog = usePostHog();

  const getCurrentSkillId = (): string | null => {
    if (!activitySession?.activityId) return "fishing";
    const activity = gameContent.activities[activitySession.activityId];
    if (activity.kind === "combat") {
      const style = activitySession.combatStyle;
      const skillMap: Record<CombatStyle, string> = {
        controlled: "attack",
        aggressive: "strength",
        defensive: "defense",
      };
      return style ? skillMap[style] : "constitution";
    } else {
      return activity.skillId;
    }
  };

  const node = nodeId
    ? (gameContent.locations[nodeId] ?? gameContent.sites[nodeId])
    : undefined;

  const regionId = node?.regionId;

  const catalog = useMemo(
    () => (regionId ? createActivityCatalog(gameContent, regionId) : []),
    [regionId],
  );

  const selectedSkill = skillId ? gameContent.skills[skillId] : undefined;

  if (!selectedSkill) {
    const currentSkillId = getCurrentSkillId();
    return <Navigate to={`/skills/${currentSkillId}`} replace />;
  }

  posthog.capture("screen_viewed", {
    screen: "skills",
    skillId: selectedSkill,
  });

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          md: "260px minmax(0, 1fr)",
        },
        gap: { xs: 2, md: 3 },
        alignItems: "start",
      }}
    >
      <SkillNavigation selectedSkill={selectedSkill} />

      <SkillOverview
        key={`${selectedSkill.id}:${regionId}`}
        skill={selectedSkill}
        catalog={catalog}
      />
    </Box>
  );
}
