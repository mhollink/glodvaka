import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuChevronDown } from "react-icons/lu";
import type { QuestComparison } from "../save-comparison-model";

export function QuestProgressDifferences({
  differences,
}: {
  readonly differences: readonly QuestComparison[];
}) {
  if (differences.length === 0) return null;
  return (
    <Accordion variant="outlined" disableGutters>
      <AccordionSummary expandIcon={<LuChevronDown />}>
        <Typography variant="subtitle2">
          Quest progression differences ({differences.length})
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Stack spacing={2} divider={<Divider flexItem />}>
          {differences.map(({ quest, local, cloud, objectives }) => (
            <Stack key={quest.id} spacing={1}>
              <Typography variant="subtitle2">{quest.name}</Typography>
              <ComparisonRow local={local} cloud={cloud} />
              {objectives.map((objective) => (
                <Stack key={objective.id} spacing={0.25}>
                  <Typography variant="caption" color="textSecondary">
                    {objective.description}
                  </Typography>
                  <ComparisonRow
                    local={objective.local}
                    cloud={objective.cloud}
                    showHeadings={false}
                  />
                </Stack>
              ))}
            </Stack>
          ))}
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
}

function ComparisonRow({
  local,
  cloud,
  showHeadings = true,
}: {
  readonly local: string;
  readonly cloud: string;
  readonly showHeadings?: boolean;
}) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        gap: 2,
        overflowWrap: "anywhere",
      }}
    >
      {[
        { title: "Local save", value: local },
        { title: "Cloud save", value: cloud },
      ].map(({ title, value }) => (
        <Stack key={title} spacing={0.25}>
          {showHeadings && (
            <Typography variant="caption" color="textSecondary">
              {title}
            </Typography>
          )}
          <Typography
            variant="body2"
            color={value === "Completed" ? "success.main" : "textPrimary"}
          >
            {value}
          </Typography>
        </Stack>
      ))}
    </Box>
  );
}
