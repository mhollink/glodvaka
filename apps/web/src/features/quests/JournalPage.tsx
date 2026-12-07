import {gameContent} from "@glodvaka/content";
import {getQuestStatus, isQuestReady} from "@glodvaka/engine";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import Chip from "@mui/material/Chip";
import LinearProgress from "@mui/material/LinearProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import {useState} from "react";
import {LuBookOpen} from "react-icons/lu";
import {useScreenView} from "@/analytics/use-screen-view";
import {selectGame, useGameStore} from "@/game";
import {getJournalQuests, type QuestFilter} from "./journal-model";
import {QuestDetailsDialog} from "./QuestDetailsDialog";
import type {QuestStatus} from "@glodvaka/domain";

export function JournalPage() {
    useScreenView("journal");
    const game = useGameStore(selectGame);
    const [filter, setFilter] = useState<QuestFilter>("active");
    const [selectedId, setSelectedId] = useState<string | null>(null);
    if (!game) return null;

    const quests = Object.values(gameContent.quests);
    const active = quests.filter(
        (quest) => getQuestStatus(game, quest.id) === "active",
    ).length;
    const completed = quests.filter(
        (quest) => getQuestStatus(game, quest.id) === "completed",
    ).length;
    const visible = getJournalQuests(game, quests, filter);
    const selected = selectedId ? gameContent.quests[selectedId] : undefined;

    return (
        <Stack spacing={3}>
            <Paper variant="outlined" sx={{p: 2}}>
                <Stack spacing={2}>
                    <Stack direction="row" spacing={2} sx={{alignItems: "center"}}>
                        <Box sx={{color: "primary.main", display: "flex"}}>
                            <LuBookOpen size={32} aria-hidden/>
                        </Box>
                        <Box>
                            <Typography variant="h5" component="h1">
                                Journal
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                                Every journey begins with a story.
                            </Typography>
                        </Box>
                    </Stack>
                    <Stack direction="row" spacing={3}>
                        <Box>
                            <Typography variant="h5" color="primary.main">
                                {active}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                                Active quests
                            </Typography>
                        </Box>
                        <Box sx={{flex: 1}}>
                            <Typography variant="h5">
                                {completed} / {quests.length}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                                Completed quests
                            </Typography>
                        </Box>
                    </Stack>
                    <LinearProgress
                        variant="determinate"
                        value={quests.length === 0 ? 0 : (completed / quests.length) * 100}
                        aria-label="Overall quest completion"
                    />
                </Stack>
            </Paper>

            <Stack spacing={1.5}>
                <Typography variant="h6" component="h2">
                    Quests
                </Typography>
                <ToggleButtonGroup
                    exclusive
                    fullWidth
                    size="small"
                    value={filter}
                    aria-label="Quest filter"
                    onChange={(_, value: QuestFilter | null) => {
                        if (value) setFilter(value);
                    }}
                >
                    <ToggleButton value="all">All</ToggleButton>
                    <ToggleButton value="discovered">Discovered</ToggleButton>
                    <ToggleButton value="active">Active</ToggleButton>
                </ToggleButtonGroup>
                {visible.length === 0 && (
                    <Typography color="textSecondary" variant="body2">
                        No{" "}
                        {filter === "active"
                            ? "active"
                            : filter === "discovered"
                                ? "discovered"
                                : "available"}{" "}
                        quests. Speak with the inhabitants of the world to discover their
                        stories.
                    </Typography>
                )}
                {visible.map((quest) => {
                    const status = getQuestStatus(game, quest.id);
                    const ready =
                        status === "active" && isQuestReady(game, quest.id, gameContent);

                    const content = (
                        <Stack spacing={0.75} sx={{p: 2, textAlign: "left"}}>
                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{alignItems: "center", flexWrap: "wrap"}}
                            >
                                <Typography
                                    variant="subtitle1"
                                    component="h3"
                                    sx={{flex: 1, minWidth: 0}}
                                >
                                    {quest.name}
                                </Typography>
                                <QuestStatusChip ready={ready} status={status}/>
                            </Stack>
                            <Typography variant="body2" color="textSecondary">
                                {quest.description}
                            </Typography>
                        </Stack>
                    );

                    return (
                        <Card variant="outlined" key={quest.id}>
                            {status === "not-started" ? (
                                content
                            ) : (
                                <CardActionArea
                                    onClick={() => setSelectedId(quest.id)}
                                    aria-label={`View ${quest.name}`}
                                >
                                    {content}
                                </CardActionArea>
                            )}
                        </Card>
                    );
                })}
            </Stack>
            {selected && getQuestStatus(game, selected.id) !== "not-started" && (
                <QuestDetailsDialog
                    quest={selected}
                    game={game}
                    onClose={() => setSelectedId(null)}
                />
            )}
        </Stack>
    );
}

function QuestStatusChip({ready, status}: { ready: boolean, status: QuestStatus }) {
    if (status === "completed") {
        return <Chip size="small" color="success" variant="filled" label="Completed"/>
    }

    if (status === "not-started") {
        return <Chip size="small" color="default" variant="outlined" label="Not started"/>
    }

    if (ready) {
        return <Chip size="small" color="success" variant="outlined" label="Ready to turn in"/>
    }

    return <Chip size="small" color="secondary" variant="filled" label="In progress"/>
}