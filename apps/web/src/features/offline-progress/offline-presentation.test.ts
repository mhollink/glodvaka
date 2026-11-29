import { describe, expect, it } from "vitest";
import { testContent } from "@/test/fixtures/test-content";
import { describeGameEvent, getReportEntries } from "./offline-presentation";

describe("Offline report entries", () => {
  const definitions = {
    "copper-ore": { name: "Copper Ore" },
    "birch-log": { name: "Birch Log" },
    bread: { name: "Bread" },
  };

  it("returns no entries for an empty record", () => {
    expect(getReportEntries({}, definitions)).toEqual([]);
  });

  it("resolves item names and quantities", () => {
    expect(getReportEntries({ "copper-ore": 50 }, definitions)).toEqual([
      {
        id: "copper-ore",
        name: "Copper Ore",
        quantity: 50,
      },
    ]);
  });

  it("sorts entries alphabetically by name", () => {
    const entries = getReportEntries(
      {
        "copper-ore": 50,
        bread: 10,
        "birch-log": 20,
      },
      definitions,
    );

    expect(entries.map((entry) => entry.id)).toEqual([
      "birch-log",
      "bread",
      "copper-ore",
    ]);
  });

  it("excludes non-positive quantities", () => {
    expect(
      getReportEntries(
        {
          "copper-ore": 50,
          bread: 0,
          "birch-log": -1,
        },
        definitions,
      ),
    ).toEqual([
      {
        id: "copper-ore",
        name: "Copper Ore",
        quantity: 50,
      },
    ]);
  });

  it("falls back to the ID for unknown definitions", () => {
    expect(getReportEntries({ "unknown-item": 5 }, definitions)).toEqual([
      {
        id: "unknown-item",
        name: "unknown-item",
        quantity: 5,
      },
    ]);
  });

  it("supports skill experience records", () => {
    expect(getReportEntries({ mining: 100 }, testContent.skills)).toEqual([
      {
        id: "mining",
        name: "Mining",
        quantity: 100,
      },
    ]);
  });
});

describe("Offline game events", () => {
  it.each([
    ["INVENTORY_FULL", "Your backpack was full"],
    ["BANK_UNAVAILABLE", "No accessible bank could be reached"],
    ["INSUFFICIENT_MATERIALS", "You ran out of the required materials"],
  ] as const)("describes %s events", (reason, expected) => {
    const description = describeGameEvent(
      {
        type: "ACTIVITY_BLOCKED",
        activityId: "test-activity",
        nodeId: "test-town",
        timestamp: 100_000,
        reason,
      },
      testContent,
    );

    expect(description).toContain(expected);
  });

  it("includes the activity and location", () => {
    const description = describeGameEvent(
      {
        type: "ACTIVITY_BLOCKED",
        activityId: "test-activity",
        nodeId: "test-town",
        timestamp: 100_000,
        reason: "BANK_UNAVAILABLE",
      },
      testContent,
    );

    expect(description).toContain("test-activity");
    expect(description).toContain(testContent.locations["test-town"]?.name);
  });

  it("describes player defeat and recovery", () => {
    const description = describeGameEvent(
      {
        type: "PLAYER_DEFEATED",
        nodeId: "test-farm",
        activityId: "fight-monster",
        monsterId: "test-monster",
        respawnLocationId: "test-town",
        timestamp: 100_000,
      },
      testContent,
    );

    expect(description).toContain("You were defeated");
    expect(description).toContain("test-monster");
    expect(description).toContain("recovered in");
    expect(description).toContain("Test town");
    expect(description).toContain("Your combat activity has ended.");
  });
});
