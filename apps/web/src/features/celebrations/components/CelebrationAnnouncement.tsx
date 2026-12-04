import { gameContent } from "@glodvaka/content";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuAward } from "react-icons/lu";
import { SkillIcon } from "@/shared/components/SkillIcon";
import type { Celebration } from "../celebration-intensity";
import { CELEBRATION_PRESETS } from "../celebration-presets";

interface Props {
  readonly celebration: Celebration;
}

export function CelebrationAnnouncement({ celebration }: Props) {
  const { intensity, milestones } = celebration;
  const milestone = milestones[0]?.level;
  if (intensity === "normal" || milestone === undefined) return null;

  const skillIds = milestones
    .filter(({ level }) => level === milestone)
    .map(({ skillId }) => skillId);
  const additional = milestones.filter(({ level }) => level !== milestone);
  const preset = CELEBRATION_PRESETS[intensity];
  const mastery = intensity === "legendary";
  const ornate = mastery || intensity === "epic";
  const names = skillIds.map((id) => gameContent.skills[id]?.name ?? id);
  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        display: "grid",
        placeItems: "center",
        pointerEvents: "none",
        zIndex: (theme) => theme.zIndex.tooltip + 2,
        px: 2,
      }}
    >
      <Stack
        role="status"
        spacing={1}
        sx={{
          alignItems: "center",
          maxWidth: "100%",
          maxHeight: "85dvh",
          overflow: "hidden",
          textAlign: "center",
          color: "primary.light",
          textShadow: "0 2px 8px #151311, 0 0 20px #C87925",
          bgcolor: "rgba(21, 19, 17, 0.88)",
          border: "1px solid",
          borderColor: "primary.dark",
          borderRadius: 2,
          px: { xs: 3, sm: 5 },
          py: mastery ? 3 : 2,
          animation: `celebration-reveal ${preset.duration}s ease both`,
          "@keyframes celebration-reveal": {
            "0%": { opacity: 0, transform: "translateY(12px) scale(0.94)" },
            "20%, 72%": { opacity: 1, transform: "translateY(0) scale(1)" },
            "100%": { opacity: 0, transform: "translateY(-8px) scale(1)" },
          },
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "grid",
            placeItems: "center",
            width: mastery ? 132 : ornate ? 104 : 72,
            height: mastery ? 132 : ornate ? 104 : 72,
            borderRadius: "50%",
            border: "1px solid",
            borderColor: "primary.main",
            outline: ornate ? "1px dashed #FFD085" : "none",
            outlineOffset: ornate ? 7 : 0,
            boxShadow: ornate ? "0 0 30px #C8792555" : "none",
            "&::before": ornate
              ? {
                  content: '""',
                  position: "absolute",
                  inset: 8,
                  borderRadius: "50%",
                  border: "1px solid #C87925",
                }
              : {},
          }}
        >
          <Typography
            sx={{
              fontFamily: "Georgia, serif",
              fontSize: mastery ? 64 : ornate ? 48 : 34,
              lineHeight: 1,
            }}
          >
            {milestone}
          </Typography>
          {mastery && (
            <Box
              sx={{
                position: "absolute",
                bottom: -11,
                bgcolor: "background.default",
                borderRadius: "50%",
                display: "flex",
                p: 0.5,
              }}
            >
              <LuAward size={24} aria-hidden />
            </Box>
          )}
        </Box>
        <Typography
          component="div"
          sx={{
            pt: ornate ? 1.5 : 0,
            fontFamily: "Georgia, serif",
            fontSize: mastery ? { xs: 22, sm: 28 } : 20,
            letterSpacing: mastery ? 2 : 1,
            textTransform: "uppercase",
          }}
        >
          {preset.title}
        </Typography>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", maxWidth: "100%" }}
        >
          {skillIds.length === 1 && <SkillIcon skillId={skillIds[0]} />}
          <Typography color="textPrimary" sx={{ overflowWrap: "anywhere" }}>
            {names.join(", ")}
          </Typography>
        </Stack>
        {mastery && (
          <Typography
            variant="caption"
            color="textSecondary"
            sx={{ fontStyle: "italic" }}
          >
            The flame within you burns eternal.
          </Typography>
        )}
        {additional.length > 0 && (
          <Stack spacing={0.75} sx={{ width: "100%", pt: 1 }}>
            <Divider />
            <Typography variant="overline" color="textSecondary">
              Additional milestones reached
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                gap: 1,
                textAlign: "left",
              }}
            >
              {additional.map(({ skillId, level }) => (
                <Stack
                  key={skillId}
                  direction="row"
                  spacing={0.75}
                  sx={{ alignItems: "center", minWidth: 0 }}
                >
                  <SkillIcon skillId={skillId} size={20} />
                  <Typography
                    variant="body2"
                    color="textPrimary"
                    sx={{ flex: 1, overflowWrap: "anywhere" }}
                  >
                    {gameContent.skills[skillId]?.name ?? skillId}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {level}
                  </Typography>
                </Stack>
              ))}
            </Box>
          </Stack>
        )}
      </Stack>
    </Box>
  );
}
