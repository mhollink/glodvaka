import { isRecord } from "@/game/persistence/is-record.ts";

const LEGACY_QUEST_ITEM_IDS = new Set([
  "outlaw-dispatch",
  "inscribed-barrow-shard",
  "missing-miners-pendant",
  "winter-court-token",
  "scorched-citadel-seal",
  "raider-cargo-manifest",
]);

export function migrateV1ToV2(value: Record<string, unknown>): unknown {
  if (!isRecord(value.character) || !isRecord(value.bank)) {
    return value;
  }

  const character = value.character;
  const bank = value.bank;

  if (!isRecord(character.backpack) || !isRecord(bank.items)) {
    return value;
  }

  const backpack = character.backpack;
  const slots = backpack.slots;

  if (!Array.isArray(slots)) {
    return value;
  }

  const flags = Object.hasOwn(value, "progressionFlags")
    ? value.progressionFlags
    : {};

  if (!isRecord(flags)) {
    return value;
  }

  return {
    ...value,
    schemaVersion: 2,
    quests: {},
    progressionFlags: Object.fromEntries(
      Object.entries(flags).filter(
        ([flagId]) =>
          !flagId.startsWith("quest-loot:") &&
          flagId !== "astrid-referred-vidar",
      ),
    ),
    character: {
      ...character,
      backpack: {
        ...backpack,
        slots: slots.filter(
          (slot: unknown) =>
            !isRecord(slot) ||
            typeof slot.itemId !== "string" ||
            !LEGACY_QUEST_ITEM_IDS.has(slot.itemId),
        ),
      },
    },
    bank: {
      ...bank,
      items: Object.fromEntries(
        Object.entries(bank.items).filter(
          ([itemId]) => !LEGACY_QUEST_ITEM_IDS.has(itemId),
        ),
      ),
    },
  };
}
