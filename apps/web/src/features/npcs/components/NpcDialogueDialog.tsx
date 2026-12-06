import type { NpcDefinition } from "@glodvaka/domain";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useId, useState } from "react";
import { LuChevronRight } from "react-icons/lu";
import { NpcAvatar } from "./NpcAvatar";

interface Props {
    readonly npc: NpcDefinition;
    readonly onClose: () => void;
}

export function NpcDialogueDialog({ npc, onClose }: Props) {
    const { dialogue } = npc;
    const titleId = useId();

    const [nodeId, setNodeId] = useState(dialogue.entryNodeId);

    const node = dialogue.nodes[nodeId];
    const choices = node?.choices ?? [];

    return (
        <Dialog
            open
            fullWidth
            maxWidth="sm"
            onClose={onClose}
            aria-labelledby={titleId}
        >
            <DialogTitle component="div">
                <Stack
                    direction="row"
                    spacing={2}
                    sx={{ alignItems: "center" }}
                >
                    <NpcAvatar name={npc.name} size={56} />

                    <Box>
                        <Typography
                            id={titleId}
                            variant="h6"
                            component="h2"
                        >
                            {npc.name}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="textSecondary"
                        >
                            {npc.title}
                        </Typography>
                    </Box>
                </Stack>
            </DialogTitle>

            <DialogContent dividers>
                <Stack spacing={2.5}>
                    <Typography
                        variant="body2"
                        color="textSecondary"
                    >
                        {npc.description}
                    </Typography>

                    <Box
                        aria-live="polite"
                        aria-atomic="true"
                        sx={{
                            p: 2,
                            borderRadius: 1,
                            bgcolor: "background.default",
                            borderLeft: "3px solid",
                            borderColor: "primary.main",
                        }}
                    >
                        <Typography
                            variant="subtitle2"
                            color="primary.main"
                            sx={{ mb: 1 }}
                        >
                            {npc.name}
                        </Typography>

                        <Typography
                            variant="body1"
                            sx={{
                                lineHeight: 1.8,
                                fontStyle: "italic",
                                whiteSpace: "pre-line",
                            }}
                        >
                            {node?.text ?? "This conversation is unavailable."}
                        </Typography>
                    </Box>

                    {choices.length > 0 ? (
                        <Stack spacing={1}>
                            <Typography
                                variant="caption"
                                color="textSecondary"
                            >
                                Choose your response
                            </Typography>

                            {choices.map((choice, index) => (
                                <Button
                                    key={`${nodeId}:${choice.nextNodeId}:${choice.text}`}
                                    variant="outlined"
                                    color="primary"
                                    fullWidth
                                    endIcon={<LuChevronRight size={18} />}
                                    onClick={() => setNodeId(choice.nextNodeId)}
                                    sx={{
                                        justifyContent: "space-between",
                                        textAlign: "left",
                                        py: 1.25,
                                        px: 1.5,
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        spacing={1.5}
                                        sx={{ alignItems: "baseline" }}
                                    >
                                        <Typography
                                            variant="body2"
                                            color="primary.main"
                                        >
                                            {index + 1}.
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="textPrimary"
                                        >
                                            {choice.text}
                                        </Typography>
                                    </Stack>
                                </Button>
                            ))}
                        </Stack>
                    ) : (
                        <>
                            <Divider />

                            <Typography
                                variant="caption"
                                color="textSecondary"
                                sx={{ textAlign: "center" }}
                            >
                                End of conversation
                            </Typography>
                        </>
                    )}
                </Stack>
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>
                    Leave conversation
                </Button>
            </DialogActions>
        </Dialog>
    );
}