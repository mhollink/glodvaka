import { gameContent } from "@glodvaka/content";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useMemo, useState } from "react";
import { LuList, LuLocateFixed, LuMap } from "react-icons/lu";
import {
  Navigate,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router";
import { useScreenView } from "@/analytics/use-screen-view";
import {
  createActivityCatalog,
  getActivitiesAtNode,
} from "@/features/activities/activity-catalog";
import { selectNodeId, useGameStore } from "@/game";
import { WorldGraph } from "./components/WorldGraph";
import { WorldNodeDetails } from "./components/WorldNodeDetails";
import { WorldNodeList } from "./components/WorldNodeList";
import { getRegionGatewayLayout, getRegionLayout } from "./layouts";
import {
  createRegionGateways,
  createRegionGraph,
  getRegionalNodes,
  getWorldNode,
} from "./world-model";

type WorldView = "map" | "list";

const regions = Object.values(gameContent.regions);
const routes = Object.values(gameContent.routes);

function worldPath(regionId: string, nodeId?: string): string {
  const path = `/world/${encodeURIComponent(regionId)}`;

  return nodeId ? `${path}?node=${encodeURIComponent(nodeId)}` : path;
}

export function WorldPage() {
  const navigate = useNavigate();
  const { regionId } = useParams();
  const [searchParams] = useSearchParams();

  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up("md"));

  const currentNodeId = useGameStore(selectNodeId);

  const activeRouteId = useGameStore((state) => {
    const session = state.game?.activeActivity;

    if (session?.status !== "running") return undefined;

    const travel = session.travel;

    return travel?.legs[travel.index]?.routeId;
  });

  const currentNode = currentNodeId
    ? getWorldNode(gameContent, currentNodeId)
    : undefined;

  const region = regions.find((candidate) => candidate.id === regionId);

  const defaultRegion = currentNode?.regionId ?? regions[0]?.id;

  const nodes = useMemo(
    () => (regionId ? getRegionalNodes(gameContent, regionId) : []),
    [regionId],
  );

  const graph = useMemo(
    () =>
      createRegionGraph(
        nodes,
        routes,
        regionId ? getRegionLayout(regionId) : undefined,
      ),
    [nodes, regionId],
  );

  const gateways = useMemo(
    () =>
      createRegionGateways(
        gameContent,
        graph,
        regionId ? getRegionGatewayLayout(regionId) : {},
      ),
    [graph, regionId],
  );

  const catalog = useMemo(
    () => (regionId ? createActivityCatalog(gameContent, regionId) : []),
    [regionId],
  );

  const [preferredView, setPreferredView] = useState<WorldView | null>(null);

  const view = graph ? (preferredView ?? (desktop ? "map" : "list")) : "list";

  const selectedNode =
    nodes.find((node) => node.id === searchParams.get("node")) ??
    nodes.find((node) => node.id === currentNodeId) ??
    nodes[0];

  const viewedNodeId = nodes.find(
    (node) => node.id === searchParams.get("node"),
  )?.id;
  useScreenView(
    region ? "world" : undefined,
    undefined,
    region?.id,
    viewedNodeId,
    view,
  );

  if (!defaultRegion) {
    return <Alert severity="info">No regions are currently defined.</Alert>;
  }

  if (!region) {
    return <Navigate to={worldPath(defaultRegion, currentNode?.id)} replace />;
  }

  function selectNode(nodeId: string) {
    if (!region) return;

    navigate(worldPath(region.id, nodeId));
  }

  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        useFlexGap
        sx={{
          justifyContent: "space-between",
          alignItems: {
            xs: "stretch",
            md: "center",
          },
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h5" component="h1">
            World
          </Typography>

          <Typography variant="body2" color="textSecondary">
            Explore settlements and activity sites.
          </Typography>
        </Box>

        <Stack
          direction="row"
          useFlexGap
          sx={{
            gap: 1.5,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <TextField
            select
            size="small"
            label="Region"
            value={region.id}
            onChange={(event) => navigate(worldPath(event.target.value))}
            sx={{ minWidth: 150 }}
          >
            {regions.map((candidate) => (
              <MenuItem key={candidate.id} value={candidate.id}>
                {candidate.name}
              </MenuItem>
            ))}
          </TextField>

          <ToggleButtonGroup
            exclusive
            size="small"
            value={view}
            aria-label="World view"
            onChange={(_, value: WorldView | null) => {
              if (value) setPreferredView(value);
            }}
          >
            <ToggleButton value="map" disabled={!graph} sx={{ gap: 1 }}>
              <LuMap size={16} aria-hidden />
              Map
            </ToggleButton>

            <ToggleButton value="list" sx={{ gap: 1 }}>
              <LuList size={16} aria-hidden />
              List
            </ToggleButton>
          </ToggleButtonGroup>

          {currentNode && (
            <Button
              size="small"
              startIcon={<LuLocateFixed size={18} />}
              onClick={() =>
                navigate(worldPath(currentNode.regionId, currentNode.id))
              }
            >
              My location
            </Button>
          )}
        </Stack>
      </Stack>

      {nodes.length === 0 ? (
        <Alert severity="info">This region has no locations yet.</Alert>
      ) : graph && view === "map" ? (
        <WorldGraph
          graph={graph}
          gateways={gateways}
          selectedNodeId={selectedNode?.id}
          currentNodeId={currentNodeId}
          activeRouteId={activeRouteId}
          onSelect={selectNode}
          onSelectGateway={(destination) =>
            navigate(worldPath(destination.regionId, destination.id))
          }
        />
      ) : (
        <WorldNodeList
          nodes={nodes}
          selectedNodeId={selectedNode?.id}
          currentNodeId={currentNodeId}
          onSelect={selectNode}
        />
      )}

      {selectedNode && (
        <WorldNodeDetails
          node={selectedNode}
          source={view}
          entries={getActivitiesAtNode(catalog, selectedNode.id)}
          canStartActivities={region.id === currentNode?.regionId}
          onSelectNode={(destination) =>
            navigate(worldPath(destination.regionId, destination.id))
          }
        />
      )}
    </Stack>
  );
}
