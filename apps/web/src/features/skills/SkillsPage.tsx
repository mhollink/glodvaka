import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import { gameContent } from "@runemark/content";
import { useMemo } from "react";
import { Navigate, useParams } from "react-router";
import { createActivityCatalog } from "@/features/activities/activity-catalog";
import { selectNodeId, useGameStore } from "@/game";
import { SkillNavigation } from "./components/SkillNavigation";
import { SkillOverview } from "./components/SkillOverview";

const defaultSkill =
  gameContent.skills.mining ?? Object.values(gameContent.skills)[0];

export function SkillsPage() {
  const { skillId } = useParams();
  const nodeId = useGameStore(selectNodeId);

  const node = nodeId
    ? (gameContent.locations[nodeId] ?? gameContent.sites[nodeId])
    : undefined;

  const regionId = node?.regionId;

  const catalog = useMemo(
    () => (regionId ? createActivityCatalog(gameContent, regionId) : []),
    [regionId],
  );

  const selectedSkill = skillId ? gameContent.skills[skillId] : undefined;

  if (!defaultSkill) {
    return <Alert severity="info">No skills are currently defined.</Alert>;
  }

  if (!selectedSkill) {
    return <Navigate to={`/skills/${defaultSkill.id}`} replace />;
  }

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
