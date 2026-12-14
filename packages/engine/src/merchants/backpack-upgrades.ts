import type { GameContent } from "@glodvaka/content";
import {
  type BackpackUpgradeDefinition,
  type GameSave,
  type MerchantDefinition,
  type MerchantId,
  removeCoins,
} from "@glodvaka/domain";
import { meetsRequirements } from "../progression/requirements";
import { getMerchantAccessError } from "./merchant-access";

export interface BackpackUpgradeOffer extends BackpackUpgradeDefinition {
  readonly accessError: string | null;
}

/** Only the next capacity tier is offered; the current capacity is the purchase ledger. */
export function getBackpackUpgradeOffer(
  state: GameSave,
  content: GameContent,
  merchant: MerchantDefinition,
): BackpackUpgradeOffer | null {
  const service = merchant.backpackUpgrades;
  const currentCapacity = state.character.backpack.capacity;
  const upgrade = service?.tiers.find(
    (tier) => tier.capacity > currentCapacity,
  );
  if (!service || !upgrade) return null;

  const accessError = getMerchantAccessError(state, content, merchant);
  if (accessError) return { ...upgrade, accessError };
  if (
    !Number.isSafeInteger(upgrade.capacity) ||
    !Number.isSafeInteger(upgrade.price) ||
    upgrade.price < 0
  ) {
    return { ...upgrade, accessError: "Invalid backpack upgrade." };
  }
  if (!meetsRequirements(state, service.requirements, content)) {
    return {
      ...upgrade,
      accessError: "Backpack upgrades are not unlocked yet.",
    };
  }
  if (!meetsRequirements(state, upgrade.requirements, content)) {
    return {
      ...upgrade,
      accessError: "Backpack upgrade requirements are not met.",
    };
  }
  if (state.character.coins < upgrade.price) {
    return { ...upgrade, accessError: "Insufficient coins." };
  }
  return { ...upgrade, accessError: null };
}

export function buyBackpackUpgrade(
  state: GameSave,
  content: GameContent,
  merchantId: MerchantId,
  capacity: number,
): GameSave {
  const merchant = Object.hasOwn(content.merchants, merchantId)
    ? content.merchants[merchantId]
    : undefined;
  if (!merchant) throw new Error(`Unknown merchant: ${merchantId}`);
  const offer = getBackpackUpgradeOffer(state, content, merchant);
  if (!offer || offer.capacity !== capacity) {
    throw new Error("This is not the next available backpack upgrade.");
  }
  if (offer.accessError) throw new Error(offer.accessError);
  const character = removeCoins(state.character, offer.price);
  return {
    ...state,
    character: {
      ...character,
      backpack: { ...character.backpack, capacity: offer.capacity },
    },
  };
}
