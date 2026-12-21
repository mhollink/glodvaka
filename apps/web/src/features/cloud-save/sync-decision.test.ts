import { describe, expect, it } from "vitest";
import {
  createLocalSaveRecord,
  type LocalSaveRecord,
} from "@/game/persistence/local-save-record";
import { createTestGame } from "@/test/fixtures/test-game";
import type { CloudSaveMetadata } from "./cloud-save-types";
import { determineSyncDecision, isDownloadDecision } from "./sync-decision";

const uid = "test-user";
const timestamp = "2026-12-01T10:00:00Z";
const cloud: CloudSaveMetadata = {
  saveId: 1,
  revision: 1,
  schemaVersion: createTestGame().schemaVersion,
  deviceId: "test-device",
  deviceName: null,
  createdAt: timestamp,
  updatedAt: timestamp,
};

function linked(): LocalSaveRecord {
  return {
    ...createLocalSaveRecord(createTestGame()),
    sync: {
      ownerUid: uid,
      saveId: cloud.saveId,
      revision: cloud.revision,
      syncedGeneration: 1,
      lastSyncedAt: timestamp,
    },
  };
}

describe("determineSyncDecision", () => {
  it("starts a new game when neither save exists", () => {
    expect(determineSyncDecision(uid, null, null)).toBe("new-game");
  });

  it("allows association of an existing local save", () => {
    expect(
      determineSyncDecision(uid, createLocalSaveRecord(createTestGame()), null),
    ).toBe("initial-upload");
  });

  it("downloads progression onto an empty device", () => {
    expect(determineSyncDecision(uid, null, cloud)).toBe("initial-download");
  });

  it("detects existing independent progression", () => {
    const local = createLocalSaveRecord(createTestGame());

    expect(determineSyncDecision(uid, local, cloud)).toBe("conflict");
  });

  it("recognizes up-to-date progression", () => {
    expect(determineSyncDecision(uid, linked(), cloud)).toBe("up-to-date");
  });

  it("uploads when only local progression changed", () => {
    expect(
      determineSyncDecision(uid, { ...linked(), generation: 2 }, cloud),
    ).toBe("upload");
  });

  it("downloads when only cloud progression changed", () => {
    expect(
      determineSyncDecision(uid, linked(), { ...cloud, revision: 2 }),
    ).toBe("download");
  });

  it("detects independently modified progression", () => {
    expect(
      determineSyncDecision(
        uid,
        { ...linked(), generation: 2 },
        { ...cloud, revision: 2 },
      ),
    ).toBe("conflict");
  });

  it("prevents synchronization with another account", () => {
    expect(determineSyncDecision("another-user", linked(), cloud)).toBe(
      "account-mismatch",
    );
  });

  it("detects a missing associated cloud save", () => {
    expect(determineSyncDecision(uid, linked(), null)).toBe("cloud-missing");
  });

  it("detects a different cloud save ID", () => {
    expect(determineSyncDecision(uid, linked(), { ...cloud, saveId: 2 })).toBe(
      "conflict",
    );
  });

  it("rejects a regressed cloud revision", () => {
    expect(
      determineSyncDecision(
        uid,
        {
          ...linked(),
          sync: {
            ownerUid: uid,
            saveId: cloud.saveId,
            revision: 2,
            syncedGeneration: 1,
            lastSyncedAt: timestamp,
          },
        },
        cloud,
      ),
    ).toBe("conflict");
  });

  it("allows downloads only for safe decisions", () => {
    expect(isDownloadDecision("initial-download")).toBe(true);
    expect(isDownloadDecision("download")).toBe(true);
    expect(isDownloadDecision("conflict")).toBe(false);
    expect(isDownloadDecision("account-mismatch")).toBe(false);
  });
});
