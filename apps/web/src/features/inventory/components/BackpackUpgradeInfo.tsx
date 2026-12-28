import { gameContent } from "@glodvaka/content";
import {
  getBackpackUpgradeOffer,
  meetsRequirement,
  meetsRequirements,
} from "@glodvaka/engine";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LuBackpack, LuMapPin } from "react-icons/lu";
import { Link } from "react-router";
import { selectGame, useGameStore } from "@/game";

export function BackpackUpgradeInfo() {
  const game = useGameStore(selectGame);

  const merchant = gameContent.merchants["haldor-merchant"];
  const service = merchant?.backpackUpgrades;

  if (!game || !merchant || !service) return null;

  const npc = gameContent.npcs[merchant.npcId];
  const location = npc ? gameContent.locations[npc.nodeId] : undefined;

  if (!npc || !location) return null;

  const offer = getBackpackUpgradeOffer(game, gameContent, merchant);

  // Hide the section when maximum capacity is reached.
  if (!offer) return null;

  const capacity = game.character.backpack.capacity;

  const unlocked =
    meetsRequirements(game, merchant.requirements, gameContent) &&
    meetsRequirements(game, service.requirements, gameContent);

  const canAfford = game.character.coins >= offer.price;

  const meetsUpgradeRequirements = meetsRequirements(
    game,
    offer.requirements,
    gameContent,
  );

  const readyToUpgrade = unlocked && canAfford && meetsUpgradeRequirements;

  const worldPath =
    `/world/${encodeURIComponent(location.regionId)}` +
    `?node=${encodeURIComponent(location.id)}`;

  return (
    <>
      <Divider />

      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <LuBackpack size={20} aria-hidden />

          <Typography variant="subtitle2" sx={{ flex: 1 }}>
            Next backpack upgrade
          </Typography>

          <Typography variant="subtitle2">
            {capacity} → {offer.capacity} slots
          </Typography>
        </Stack>

        {!unlocked ? (
          <Typography variant="body2" color="textSecondary">
            Complete A Burden Worth Carrying to unlock backpack upgrades from{" "}
            {npc.name} in {location.name}.
          </Typography>
        ) : (
          <>
            <Typography variant="body2" color="textSecondary">
              Speak to {npc.name} in {location.name} to expand your backpack.
            </Typography>

            <Stack spacing={0.5}>
              <RequirementRow
                label="Cost"
                value={
                  offer.price === 0
                    ? "Free"
                    : `${offer.price.toLocaleString()} coins`
                }
                met={canAfford}
              />

              {offer.requirements?.map((requirement) => {
                if (requirement.kind !== "skill-level") {
                  return null;
                }

                const skill = gameContent.skills[requirement.skillId];

                return (
                  <RequirementRow
                    key={requirement.skillId}
                    label={skill?.name ?? requirement.skillId}
                    value={`Level ${requirement.level}`}
                    met={meetsRequirement(game, requirement, gameContent)}
                  />
                );
              })}
            </Stack>

            {readyToUpgrade && (
              <Typography variant="body2" color="success.main">
                You are ready to upgrade your backpack.
              </Typography>
            )}
          </>
        )}

        <Button
          component={Link}
          to={worldPath}
          variant="outlined"
          size="small"
          fullWidth
          startIcon={<LuMapPin size={16} />}
        >
          Locate {npc.name}
        </Button>
      </Stack>
    </>
  );
}

interface RequirementRowProps {
  readonly label: string;
  readonly value: string;
  readonly met: boolean;
}

function RequirementRow({ label, value, met }: RequirementRowProps) {
  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Typography variant="body2" color="textSecondary">
        {label}
      </Typography>

      <Typography variant="body2" color={met ? "success" : "textSecondary"}>
        {value}
      </Typography>
    </Stack>
  );
}
