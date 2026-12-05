import { gameContent } from "@glodvaka/content";
import { MAX_SKILL_LEVEL } from "@glodvaka/domain";
import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import {
    selectMasteredSkillCount,
    selectTotalExperience,
    selectTotalSkillLevel,
    useGameStore,
} from "@/game";

const skillCount = Object.keys(gameContent.skills).length;
const maximumTotalLevel = skillCount * MAX_SKILL_LEVEL;

const compactNumberFormatter = new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 2,
});

export function SkillStatistics() {
    const totalLevel = useGameStore(selectTotalSkillLevel) ?? 0;
    const totalExperience = useGameStore(selectTotalExperience) ?? 0;
    const masteredSkills = useGameStore(selectMasteredSkillCount) ?? 0;

    const progress = (totalLevel / maximumTotalLevel) * 100;

    return (
        <Stack spacing={1.5}>
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: 1,
                }}
            >
                <Statistic
                    label="Total level"
                    value={totalLevel.toLocaleString()}
                />

                <Statistic
                    label="Total experience"
                    value={compactNumberFormatter.format(totalExperience)}
                    description={`${totalExperience.toLocaleString()} XP`}
                />

                <Statistic
                    label="Mastered skills"
                    value={masteredSkills.toLocaleString()}
                    suffix={`/${skillCount}`}
                />
            </Box>

            <LinearProgress
                variant="determinate"
                value={progress}
                aria-label="Overall skill level progression"
                sx={{
                    height: 6,
                    borderRadius: 1,
                }}
            />

            <Typography
                variant="caption"
                color="textSecondary"
                sx={{ textAlign: "center" }}
            >
                Overall skill level progression: {progress.toFixed(1)}%
            </Typography>
        </Stack>
    );
}

interface StatisticProps {
    readonly label: string;
    readonly value: string;
    readonly suffix?: string;
    readonly description?: string;
}

function Statistic({
                       label,
                       value,
                       suffix,
                       description,
                   }: StatisticProps) {
    return (
        <Stack
            spacing={0.5}
            sx={{
                alignItems: "center",
                textAlign: "center",
                minWidth: 0,
            }}
        >
            <Typography variant="caption" color="textSecondary">
                {label}
            </Typography>

            <Typography
                variant="h5"
                color="primary.light"
                title={description}
                sx={{
                    fontWeight: 600,
                    fontVariantNumeric: "tabular-nums",
                    whiteSpace: "nowrap",
                }}
            >
                {value}

                {suffix && (
                    <Typography
                        component="span"
                        variant="body2"
                        color="textSecondary"
                    >
                        {suffix}
                    </Typography>
                )}
            </Typography>
        </Stack>
    );
}