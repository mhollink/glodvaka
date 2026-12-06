import type { NpcDefinition } from "@glodvaka/domain";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { LuMessageCircle } from "react-icons/lu";
import { NpcAvatar } from "./NpcAvatar";
import { NpcDialogueDialog } from "./NpcDialogueDialog";

interface Props {
    readonly npcs: readonly NpcDefinition[];
    readonly canInteract: boolean;
}

export function NpcList({ npcs, canInteract }: Props) {
    const [selectedNpcId, setSelectedNpcId] =
        useState<string | null>(null);

    const selectedNpc = npcs.find(
        (npc) => npc.id === selectedNpcId,
    );

    if (npcs.length === 0) return null;

    return (
        <Stack spacing={1}>
            <Typography variant="subtitle2">
                Inhabitants
            </Typography>

            {npcs.map((npc) => (
                <Paper
                    key={npc.id}
                    variant="outlined"
                    sx={{ p: 1.5 }}
                >
                    <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{ alignItems: "center" }}
                    >
                        <NpcAvatar name={npc.name} size={44} />

                        <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography variant="subtitle2">
                                {npc.name}
                            </Typography>

                            <Typography
                                variant="caption"
                                color="textSecondary"
                            >
                                {npc.title}
                            </Typography>
                        </Box>

                        <Button
                            variant="outlined"
                            size="small"
                            disabled={!canInteract}
                            startIcon={<LuMessageCircle size={16} />}
                            onClick={() => setSelectedNpcId(npc.id)}
                        >
                            Talk
                        </Button>
                    </Stack>
                </Paper>
            ))}

            {!canInteract && (
                <Typography
                    variant="caption"
                    color="textSecondary"
                >
                    You must be at this location to speak to its inhabitants.
                </Typography>
            )}

            {selectedNpc && canInteract && (
                <NpcDialogueDialog
                    key={selectedNpc.id}
                    npc={selectedNpc}
                    onClose={() => setSelectedNpcId(null)}
                />
            )}
        </Stack>
    );
}