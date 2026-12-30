import type { GameContent } from "@glodvaka/content";
import { SAVE_SCHEMA_VERSION } from "@glodvaka/domain";
import { isRecord } from "@/game/persistence/is-record.ts";
import { migrateV1ToV2 } from "./migrateV1toV2";
import { migrateV2ToV3 } from "./migrateV2toV3";

type Migration = (
  value: Record<string, unknown>,
  content: GameContent,
) => unknown;

const migrations: Readonly<Partial<Record<number, Migration>>> = {
  1: migrateV1ToV2,
  2: migrateV2ToV3,
};

export function migrateGameSave(value: unknown, content: GameContent): unknown {
  if (!isRecord(value)) {
    return value;
  }

  const version = value.schemaVersion;

  if (
    typeof version !== "number" ||
    !Number.isSafeInteger(version) ||
    version < 1 ||
    version >= SAVE_SCHEMA_VERSION
  ) {
    return value;
  }

  const migration = migrations[version];

  if (!migration) {
    return value;
  }

  const migrated = migration(value, content);

  if (!isRecord(migrated) || migrated.schemaVersion !== version + 1) {
    return value;
  }

  return migrateGameSave(migrated, content);
}
