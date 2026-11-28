import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type {
  GraphNode,
  GraphRoute,
  RegionGraph,
  WorldNodeKind,
} from "../world-model";

interface Props {
  readonly graph: RegionGraph;
  readonly selectedNodeId: string | undefined;
  readonly currentNodeId: string | undefined;
  readonly activeRouteId: string | undefined;
  readonly onSelect: (nodeId: string) => void;
}

const nodeBackgrounds: Readonly<Record<WorldNodeKind, string>> = {
  settlement: "#D5AC70",
  gathering: "#83BA91",
  combat: "#D48080",
  mixed: "linear-gradient(90deg, #83BA91 50%, #D48080 50%)",
  site: "#A4B1C2",
};
const mapBackground = "#16232B";
const playerLocationColor = "#BE9AF5";

export function WorldGraph({
  graph,
  selectedNodeId,
  currentNodeId,
  activeRouteId,
  onSelect,
}: Props) {
  return (
    <Paper variant="outlined" sx={{ overflow: "hidden" }}>
      <Box sx={{ overflowX: "auto" }}>
        <Box
          sx={{
            position: "relative",
            minWidth: 840,
            height: 510,
            bgcolor: "#16232B",
            backgroundImage:
              "radial-gradient(circle at 48% 45%, #223638, transparent 70%)",
          }}
        >
          <RouteLayer
            routes={graph.routes}
            selectedNodeId={selectedNodeId}
            activeRouteId={activeRouteId}
          />

          {graph.nodes.map((node) => (
            <NodeMarker
              key={node.id}
              node={node}
              selected={node.id === selectedNodeId}
              current={node.id === currentNodeId}
              onSelect={() => onSelect(node.id)}
            />
          ))}
        </Box>
      </Box>

      <GraphLegend />
    </Paper>
  );
}

interface RouteLayerProps {
  readonly routes: readonly GraphRoute[];
  readonly selectedNodeId: string | undefined;
  readonly activeRouteId: string | undefined;
}

function RouteLayer({
  routes,
  selectedNodeId,
  activeRouteId,
}: RouteLayerProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
      }}
    >
      {routes.map(({ route, from, to }) => {
        const active = route.id === activeRouteId;

        const connected =
          from.id === selectedNodeId || to.id === selectedNodeId;

        const stroke = active ? "#7EA8DB" : connected ? "#D5AC70" : "#657B7A";

        return (
          <line
            key={route.id}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke={stroke}
            strokeWidth={active ? 3 : connected ? 2 : 1.25}
            strokeDasharray={active ? undefined : "5 5"}
            vectorEffect="non-scaling-stroke"
          >
            <title>
              {from.name} to {to.name}: {route.durationMs / 1_000}s
            </title>
          </line>
        );
      })}
    </svg>
  );
}

interface NodeMarkerProps {
  readonly node: GraphNode;
  readonly selected: boolean;
  readonly current: boolean;
  readonly onSelect: () => void;
}

function NodeMarker({ node, selected, current, onSelect }: NodeMarkerProps) {
  const settlement = node.kind === "settlement";

  return (
    <ButtonBase
      onClick={onSelect}
      aria-label={`${node.name}${current ? ", current location" : ""}`}
      aria-pressed={selected}
      sx={{
        position: "absolute",
        left: `${node.x}%`,
        top: `${node.y}%`,
        transform: "translate(-50%, -50%)",
        width: 36,
        height: 36,
        borderRadius: "50%",
        zIndex: selected ? 3 : current ? 2 : 1,
        bgcolor: "#16232B",

        outline: selected ? "2px solid #E5EDF7" : "none",

        outlineOffset: 3,

        "&:hover": {
          bgcolor: "#304846",
          zIndex: 4,
        },

        "&.Mui-focusVisible": {
          outline: "3px solid #7EA8DB",
          outlineOffset: 3,
        },
      }}
    >
      <Box
        sx={{
          width: settlement ? 17 : 12,
          height: settlement ? 17 : 12,
          borderRadius: settlement ? 1 : "50%",
          background: nodeBackgrounds[node.kind],

          boxShadow: current
            ? `0 0 0 2px ${mapBackground}, 0 0 0 5px ${playerLocationColor}`
            : "none",
        }}
      />

      <Typography
        component="span"
        variant="caption"
        sx={{
          position: "absolute",
          top: 38,
          left: "50%",
          transform: "translateX(-50%)",
          whiteSpace: "nowrap",
          bgcolor: "#16232B",
          px: 0.75,
          py: 0.25,
          borderRadius: 0.5,
          color: selected ? "text.primary" : "#D5E0E0",
          fontWeight: selected ? 700 : 500,
        }}
      >
        {node.name}
      </Typography>
    </ButtonBase>
  );
}

function GraphLegend() {
  return (
    <Stack
      direction="row"
      useFlexGap
      sx={{
        p: 1.5,
        gap: 2,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      {Object.entries(nodeBackgrounds)
        .filter(([kind]) => kind !== "site")
        .map(([kind, color]) => (
          <Stack
            key={kind}
            direction="row"
            spacing={0.75}
            sx={{ alignItems: "center" }}
          >
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: kind === "settlement" ? 0.5 : "50%",
                background: color,
              }}
            />

            <Typography variant="caption" sx={{ textTransform: "capitalize" }}>
              {kind}
            </Typography>
          </Stack>
        ))}

      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            border: `2px solid ${playerLocationColor}`,
          }}
        />

        <Typography variant="caption">Current location</Typography>
      </Stack>
    </Stack>
  );
}
