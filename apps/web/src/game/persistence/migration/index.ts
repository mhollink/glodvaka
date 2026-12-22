import { isRecord } from "@/game/persistence/is-record.ts";
import { migrateV1ToV2 } from "@/game/persistence/migration/migrateV1toV2.ts";

export function migrateGameSave(value: unknown): unknown {
  if (!isRecord(value)) {
    return value;
  }

  if (value.schemaVersion === 1) {
    return migrateV1ToV2(value);
  }

  return value;
}
