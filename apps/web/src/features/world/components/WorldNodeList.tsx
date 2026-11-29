import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
import { nodePresentation } from "@/features/world/node-presentation.ts";
import type { RegionalNode } from "../world-model";

interface Props {
  readonly nodes: readonly RegionalNode[];
  readonly selectedNodeId: string | undefined;
  readonly currentNodeId: string | undefined;
  readonly onSelect: (nodeId: string) => void;
}

export function WorldNodeList({
  nodes,
  selectedNodeId,
  currentNodeId,
  onSelect,
}: Props) {
  return (
    <Paper variant="outlined">
      <List
        component="div"
        disablePadding
        sx={{
          maxHeight: 420,
          overflowY: "auto",
          p: 1,
        }}
      >
        {nodes.map((node) => {
          const presentation = nodePresentation[node.kind];
          const Icon = presentation.icon;

          return (
            <ListItemButton
              key={node.id}
              component="button"
              selected={node.id === selectedNodeId}
              aria-pressed={node.id === selectedNodeId}
              onClick={() => onSelect(node.id)}
              sx={{
                width: "100%",
                borderRadius: 1,
                textAlign: "left",
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <Box sx={{ color: presentation.color }}>
                  <Icon size={22} aria-hidden />
                </Box>
              </ListItemIcon>

              <ListItemText
                primary={node.name}
                secondary={presentation.label}
              />

              {node.id === currentNodeId && (
                <Chip
                  size="small"
                  color="primary"
                  variant="outlined"
                  label="Current"
                />
              )}
            </ListItemButton>
          );
        })}
      </List>
    </Paper>
  );
}
