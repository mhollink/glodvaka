import {type SkillDefinition} from "@glodvaka/domain";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {useId} from "react";
import {skillCategories} from "../skill-categories";
import {SkillNavigationItem} from "./SkillNavigationItem";
import {SkillStatistics} from "@/features/skills/components/SkillStatistics.tsx";
import IconButton from "@mui/material/IconButton";
import {LuX} from "react-icons/lu";

interface Props {
    readonly open: boolean;
    readonly selectedSkill: SkillDefinition;
    readonly onClose: () => void;
}

export function SkillSelectionDrawer({open, selectedSkill, onClose}: Props) {
    const titleId = useId();

    return (
        <Drawer
            anchor="bottom"
            open={open}
            onClose={onClose}
            slotProps={{
                paper: {
                    role: "dialog",
                    "aria-modal": true,
                    "aria-labelledby": titleId,
                    sx: {
                        maxHeight: "85dvh",
                        borderTopLeftRadius: 16,
                        borderTopRightRadius: 16,
                        pb: "env(safe-area-inset-bottom, 0px)",
                    },
                },
            }}
        >
            <Stack sx={{ p: 2 }} spacing={2}>
                <Stack
                    direction="row"
                    sx={{
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Typography id={titleId} variant="h6" component="h2">
                        Skills
                    </Typography>

                    <IconButton
                        onClick={onClose}
                        aria-label="Close skill selection"
                    >
                        <LuX />
                    </IconButton>
                </Stack>

                <SkillStatistics />
            </Stack>

            <Divider/>

            <Stack
                spacing={2}
                sx={{
                    p: 2,
                    overflowY: "auto",
                    minHeight: 0,
                }}
            >
                {skillCategories.map((category) => (
                    <Stack key={category.id} spacing={1}>
                        <Typography
                            variant="overline"
                            color="textSecondary"
                            sx={{fontWeight: 600}}
                        >
                            {category.label}
                        </Typography>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                                gap: 1,
                            }}
                        >
                            {category.skills.map((skill) => (
                                <SkillNavigationItem
                                    key={skill.id}
                                    skill={skill}
                                    selected={skill.id === selectedSkill.id}
                                    compact
                                    onSelect={onClose}
                                />
                            ))}
                        </Box>
                    </Stack>
                ))}
            </Stack>
        </Drawer>
    );
}
