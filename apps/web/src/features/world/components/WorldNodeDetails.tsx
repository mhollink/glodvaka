import { gameContent } from "@glodvaka/content";
import type { LocationFacility, WorldNodeDefinition } from "@glodvaka/domain";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { IconType } from "react-icons";
import {
  LuAmphora,
  LuAnvil,
  LuArrowRight,
  LuBeer,
  LuChurch,
  LuCookingPot,
  LuFlame,
  LuHammer,
  LuHop,
  LuLandmark,
  LuLayers,
  LuLogs,
  LuScissors,
  LuSparkles,
  LuStore,
  LuWheat,
} from "react-icons/lu";
import type { ActivityCatalogEntry } from "@/features/activities/activity-catalog";
import { ActivityList } from "@/features/activities/components/ActivityList";
import { TravelAction } from "@/features/world/components/TravelAction.tsx";
import { nodePresentation } from "../node-presentation";
import type { NodeConnection } from "../world-model";
import { getNodeConnections, type RegionalNode } from "../world-model";
import {getNpcsAtNode} from "@/features/npcs/npc-catalog.ts";
import {useGameStore} from "@/game";
import {NpcList} from "@/features/npcs/components/NpcList.tsx";

interface Props {
  readonly node: RegionalNode;
  readonly source: "map" | "list";
  readonly entries: readonly ActivityCatalogEntry[];
  readonly onSelectNode: (node: WorldNodeDefinition) => void;
}

interface FacilityPresentation {
  readonly label: string;
  readonly icon: IconType;
}

const facilityPresentation: Readonly<
  Record<LocationFacility, FacilityPresentation>
> = {
  bank: { label: "Bank", icon: LuLandmark },
  hearth: { label: "Hearth", icon: LuFlame },
  forge: { label: "Forge", icon: LuAnvil },
  sawmill: { label: "Sawmill", icon: LuLogs },
  mill: { label: "Mill", icon: LuWheat },
  workshop: { label: "Workshop", icon: LuHammer },
  tannery: { label: "Tannery", icon: LuScissors },
  loom: { label: "Loom", icon: LuLayers },
  altar: { label: "Altar", icon: LuChurch },
  brewery: { label: "Brewery", icon: LuHop },
  kiln: { label: "Kiln", icon: LuAmphora },
  marketplace: { label: "Marketplace", icon: LuStore },
  runeforge: { label: "Runeforge", icon: LuSparkles },
  smokehouse: { label: "Smokehouse", icon: LuCookingPot },
  tavern: { label: "Tavern", icon: LuBeer },
};
export function WorldNodeDetails({
  node,
  source,
  entries,
  onSelectNode,
}: Props) {
  const region = gameContent.regions[node.regionId];
  const facilities = gameContent.locations[node.id]?.facilities ?? [];
  const connections = getNodeConnections(gameContent, node.id);
  const npcs = getNpcsAtNode(gameContent, node.id);

  const canInteract = useGameStore((state) => {
    const game = state.game;

    if (!game || game.character.nodeId !== node.id) {
      return false;
    }

    const isTraveling =
        game.standaloneTravel !== undefined ||
        (game.activeActivity?.status === "running" &&
            game.activeActivity.travel !== null);

    return !isTraveling;
  });

  return (
    <Stack spacing={2}>
      <Paper variant="outlined" sx={{ p: 2.5 }}>
        <Stack spacing={2}>
          <Stack
            direction="row"
            useFlexGap
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Box>
              <Typography variant="h5" component="h2">
                {node.name}
              </Typography>

              <Typography variant="body2" color="textSecondary">
                {node.kind === "settlement" ? "Settlement" : "Activity site"}
                {" · "}
                {region?.name ?? node.regionId}
              </Typography>
            </Box>

            <TravelAction nodeId={node.id} />
          </Stack>

          {facilities.length > 0 && (
            <>
              <Divider />
              <Facilities facilities={facilities} />
            </>
          )}

          {npcs.length > 0 && (
              <>
                <Divider />
                <NpcList
                    key={`${node.id}:${canInteract}`}
                    npcs={npcs}
                    canInteract={canInteract}
                />
              </>
          )}

          <Divider />

          <Typography variant="subtitle2">Connected routes</Typography>

          {connections.length === 0 ? (
            <Typography variant="body2" color="textSecondary">
              No connected routes.
            </Typography>
          ) : (
            <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", gap: 1 }}>
              {connections.map((connection) => (
                <ConnectionChip
                  key={connection.route.id}
                  connection={connection}
                  regionId={node.regionId}
                  onSelect={onSelectNode}
                />
              ))}
            </Stack>
          )}
        </Stack>
      </Paper>

      <Typography variant="h6" component="h2">
        Available activities
      </Typography>

      {entries.length === 0 ? (
        <Alert severity="info">
          No activities are currently available at this location.
        </Alert>
      ) : (
        <ActivityList key={node.id} entries={entries} source={source} />
      )}
    </Stack>
  );
}

function Facilities({
  facilities,
}: {
  readonly facilities: readonly LocationFacility[];
}) {
  return (
    <Stack spacing={1}>
      <Typography variant="subtitle2">Facilities</Typography>

      <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", gap: 1 }}>
        {facilities.map((facility) => {
          const presentation = facilityPresentation[facility];
          const Icon = presentation.icon;

          return (
            <Chip
              key={facility}
              label={presentation.label}
              icon={<Icon size={16} aria-hidden />}
              variant="outlined"
            />
          );
        })}
      </Stack>
    </Stack>
  );
}

interface ConnectionChipProps {
  readonly connection: NodeConnection;
  readonly regionId: string;
  readonly onSelect: (node: WorldNodeDefinition) => void;
}

function ConnectionChip({
  connection,
  regionId,
  onSelect,
}: ConnectionChipProps) {
  const { route, destination } = connection;

  const presentation = nodePresentation[destination.kind];
  const Icon = presentation.icon;

  const external = destination.regionId !== regionId;

  const destinationRegion = gameContent.regions[destination.regionId];

  return (
    <Chip
      variant="outlined"
      color={external ? "secondary" : "default"}
      clickable
      icon={<Icon size={16} color={presentation.color} aria-hidden />}
      label={
        <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
          <span>{destination.name}</span>

          {external && (
            <Typography component="span" variant="caption" color="inherit">
              · {destinationRegion?.name ?? destination.regionId}
            </Typography>
          )}

          <Typography component="span" variant="caption" color="inherit">
            · {route.durationMs / 1_000}s
          </Typography>

          {external && <LuArrowRight size={16} aria-hidden />}
        </Stack>
      }
      onClick={() => onSelect(destination)}
    />
  );
}
