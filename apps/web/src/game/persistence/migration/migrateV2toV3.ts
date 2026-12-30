import type { GameContent } from "@glodvaka/content";
import { isRecord } from "@/game/persistence/is-record.ts";

export function migrateV2ToV3(
  value: Record<string, unknown>,
  content: GameContent,
): unknown {
  if (value.schemaVersion !== 2) {
    return value;
  }
  const character = value.character;
  if (!isRecord(character)) {
    return value;
  }
  const equipment = character.equipment;
  if (!isRecord(equipment)) {
    return value;
  }

  if (!Object.hasOwn(equipment, "tool")) {
    return {
      ...value,
      schemaVersion: 3,
    };
  }

  const { tool, ...remainingEquipment } = equipment;

  if (typeof tool !== "string" || !Object.hasOwn(content.items, tool)) {
    return value;
  }

  const definition = content.items[tool]?.equipment;

  if (definition?.kind !== "tool") {
    return value;
  }

  const slot = definition.slot;

  if (Object.hasOwn(remainingEquipment, slot)) {
    return value;
  }

  return {
    ...value,
    schemaVersion: 3,
    character: {
      ...character,
      equipment: {
        ...remainingEquipment,
        [slot]: tool,
      },
    },
  };
}
