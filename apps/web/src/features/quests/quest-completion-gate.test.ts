import { describe, expect, it, vi } from "vitest";
import { createQuestCompletionGate } from "./quest-completion-gate";

describe("Quest completion presentation gate", () => {
  it("defers presentation until the dialogue releases its blocker", () => {
    const gate = createQuestCompletionGate();
    const listener = vi.fn();
    gate.subscribe(listener);

    expect(gate.isDeferred()).toBe(false);
    const release = gate.defer();
    expect(gate.isDeferred()).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);

    release();
    expect(gate.isDeferred()).toBe(false);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("waits for all blockers and releases each only once", () => {
    const gate = createQuestCompletionGate();
    const listener = vi.fn();
    gate.subscribe(listener);
    const first = gate.defer();
    const second = gate.defer();

    first();
    first();
    expect(gate.isDeferred()).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);

    second();
    second();
    expect(gate.isDeferred()).toBe(false);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("supports repeated mount and cleanup cycles", () => {
    const gate = createQuestCompletionGate();
    gate.defer()();
    const release = gate.defer();
    expect(gate.isDeferred()).toBe(true);
    release();
    expect(gate.isDeferred()).toBe(false);
  });

  it("stops notifying unsubscribed listeners", () => {
    const gate = createQuestCompletionGate();
    const listener = vi.fn();
    const unsubscribe = gate.subscribe(listener);
    unsubscribe();
    gate.defer()();
    expect(listener).not.toHaveBeenCalled();
  });
});
