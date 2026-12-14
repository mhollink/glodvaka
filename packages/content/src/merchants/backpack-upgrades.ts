import type { BackpackUpgradeServiceDefinition } from "@glodvaka/domain";

/** Set this flag in Haldor's future quest-completion dialogue. */
export const backpackUpgradesUnlockedFlag = "haldor-backpack-upgrades-unlocked";

export const haldorBackpackUpgrades = {
  requirements: [{ kind: "flag", flagId: backpackUpgradesUnlockedFlag }],
  tiers: [
    { capacity: 20, price: 0 },
    {
      capacity: 24,
      price: 50_000,
      requirements: [{ kind: "skill-level", skillId: "strength", level: 20 }],
    },
    {
      capacity: 28,
      price: 125_000,
      requirements: [{ kind: "skill-level", skillId: "strength", level: 40 }],
    },
    {
      capacity: 32,
      price: 312_500,
      requirements: [{ kind: "skill-level", skillId: "strength", level: 60 }],
    },
    {
      capacity: 36,
      price: 781_250,
      requirements: [{ kind: "skill-level", skillId: "strength", level: 80 }],
    },
    {
      capacity: 40,
      price: 1_953_125,
      requirements: [{ kind: "skill-level", skillId: "strength", level: 99 }],
    },
  ],
} satisfies BackpackUpgradeServiceDefinition;
