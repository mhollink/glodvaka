import type { BackpackUpgradeServiceDefinition } from "@glodvaka/domain";

export const backpackUpgradesUnlockedFlag = "haldor-backpack-upgrades-unlocked";

export const haldorBackpackUpgrades = {
  requirements: [{ kind: "flag", flagId: backpackUpgradesUnlockedFlag }],
  tiers: [
    { capacity: 20, price: 0 },
    {
      capacity: 24,
      price: 150_000,
      requirements: [{ kind: "skill-level", skillId: "strength", level: 20 }],
    },
    {
      capacity: 28,
      price: 450_000,
      requirements: [{ kind: "skill-level", skillId: "strength", level: 40 }],
    },
    {
      capacity: 32,
      price: 1_350_000,
      requirements: [{ kind: "skill-level", skillId: "strength", level: 60 }],
    },
    {
      capacity: 36,
      price: 4_050_000,
      requirements: [{ kind: "skill-level", skillId: "strength", level: 80 }],
    },
    {
      capacity: 40,
      price: 12_150_000,
      requirements: [{ kind: "skill-level", skillId: "strength", level: 99 }],
    },
  ],
} satisfies BackpackUpgradeServiceDefinition;
