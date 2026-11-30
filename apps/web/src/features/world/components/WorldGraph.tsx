import type { WorldNodeDefinition } from "@glodvaka/domain";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { LuArrowRight } from "react-icons/lu";
import type {
  GraphNode,
  GraphRoute,
  RegionGateway,
  RegionGraph,
  WorldNodeKind,
} from "../world-model";

interface Props {
  readonly graph: RegionGraph;
  readonly selectedNodeId: string | undefined;
  readonly currentNodeId: string | undefined;
  readonly activeRouteId: string | undefined;
  readonly onSelect: (nodeId: string) => void;
  readonly gateways: readonly RegionGateway[];
  readonly onSelectGateway: (destination: WorldNodeDefinition) => void;
}

const nodeBackgrounds: Readonly<Record<WorldNodeKind, string>> = {
  settlement: "#C9A46B",
  gathering: "#89B88B",
  combat: "#DC7874",
  mixed: "linear-gradient(90deg, #83BA91 50%, #D48080 50%)",
  site: "#B5A89A",
};
const mapBackground = "#211E1B";
const playerLocationColor = "#91B9C1";

export function WorldGraph({
  graph,
  selectedNodeId,
  currentNodeId,
  activeRouteId,
  onSelect,
  gateways,
  onSelectGateway,
}: Props) {
  return (
    <Paper variant="outlined" sx={{ overflow: "hidden" }}>
      <Box sx={{ overflowX: "auto" }}>
        <Box
          sx={{
            position: "relative",
            minWidth: 840,
            height: 640,
            bgcolor: mapBackground,
            backgroundImage:
              "radial-gradient(circle at 48% 45%, #393027, transparent 70%)",
          }}
        >
          <RouteLayer
            routes={graph.routes}
            gateways={gateways}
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

          {gateways.map((gateway) => (
            <GatewayMarker
              key={gateway.route.id}
              gateway={gateway}
              onSelect={() => onSelectGateway(gateway.destination)}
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
  readonly gateways: readonly RegionGateway[];
}

function RouteLayer({
  routes,
  gateways,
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

        const stroke = active ? "#FFAD40" : connected ? "#C9A46B" : "#766A5D";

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

      {gateways.map(({ route, from, x, y }) => {
        const active = route.id === activeRouteId;
        const connected = from.id === selectedNodeId;

        return (
          <line
            key={route.id}
            x1={from.x}
            y1={from.y}
            x2={x}
            y2={y}
            stroke={active ? "#FFAD40" : "#C98B68"}
            strokeWidth={active ? 3 : connected ? 2 : 1.5}
            strokeDasharray={active ? undefined : "5 5"}
            vectorEffect="non-scaling-stroke"
            opacity={active || connected ? 1 : 0.7}
          />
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
        bgcolor: mapBackground,

        outline: selected ? "2px solid #F1E8DC" : "none",

        outlineOffset: 3,

        "&:hover": {
          bgcolor: "#40352A",
          zIndex: 4,
        },

        "&.Mui-focusVisible": {
          outline: "3px solid #FFAD40",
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
          bgcolor: mapBackground,
          px: 0.75,
          py: 0.25,
          borderRadius: 0.5,
          color: selected ? "text.primary" : "#D8CBB9",
          fontWeight: selected ? 700 : 500,
        }}
      >
        {node.name}
      </Typography>
    </ButtonBase>
  );
}

interface GatewayMarkerProps {
  readonly gateway: RegionGateway;
  readonly onSelect: () => void;
}

function GatewayMarker({ gateway, onSelect }: GatewayMarkerProps) {
  const { destination, regionName, route } = gateway;

  return (
    <Tooltip
      title={`${destination.name} · ${regionName} · ${route.durationMs / 1_000}s`}
      arrow
    >
      <ButtonBase
        onClick={onSelect}
        aria-label={`View ${destination.name} in ${regionName}`}
        sx={{
          position: "absolute",
          left: `${gateway.x}%`,
          top: `${gateway.y}%`,
          transform: "translate(-50%, -50%)",
          width: 36,
          height: 30,
          border: 1.5,
          borderColor: "secondary.main",
          borderRadius: 1.5,
          bgcolor: mapBackground,
          color: "secondary.main",
          zIndex: 2,

          "&:hover": {
            bgcolor: "#40352A",
            zIndex: 4,
          },

          "&.Mui-focusVisible": {
            outline: "2px solid",
            outlineColor: "secondary.main",
            outlineOffset: 3,
          },
        }}
      >
        <LuArrowRight size={20} aria-hidden />

        <Stack
          component="span"
          spacing={0}
          sx={{
            position: "absolute",
            top: 35,
            left: "50%",
            transform: "translateX(-50%)",
            whiteSpace: "nowrap",
            bgcolor: mapBackground,
            px: 0.75,
            py: 0.25,
            borderRadius: 0.5,
          }}
        >
          <Typography
            component="span"
            variant="caption"
            color="secondary.main"
            sx={{ fontWeight: 600 }}
          >
            {regionName}
          </Typography>

          <Typography component="span" variant="caption" color="textSecondary">
            {destination.name}
          </Typography>
        </Stack>
      </ButtonBase>
    </Tooltip>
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

      <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            display: "flex",
            color: "secondary.main",
          }}
        >
          <LuArrowRight size={16} aria-hidden />
        </Box>

        <Typography variant="caption">Regional connection</Typography>
      </Stack>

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
