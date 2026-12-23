import { gameContent } from "@glodvaka/content";
import { LuPackage } from "react-icons/lu";
import { describe, expect, it } from "vitest";
import { isRegisteredIcon, resolveIcon } from "./icon-registry";

describe("Icon registry", () => {
  it("resolves registered icons", () => {
    expect(isRegisteredIcon("ore")).toBe(true);
    expect(resolveIcon("ore")).not.toBe(LuPackage);
  });

  it("returns a fallback for missing icons", () => {
    expect(resolveIcon()).toBe(LuPackage);
  });

  it("returns a fallback for unknown icons", () => {
    expect(resolveIcon("unknown-icon")).toBe(LuPackage);
  });

  it("does not resolve inherited object properties", () => {
    expect(isRegisteredIcon("constructor")).toBe(false);
    expect(resolveIcon("constructor")).toBe(LuPackage);
    expect(resolveIcon("__proto__")).toBe(LuPackage);
  });
});

describe("Content icons", () => {
  const definitions = [
    ...Object.values(gameContent.items),
    ...Object.values(gameContent.skills),
  ];

  it.each(definitions)("has a valid icon definition for $id", (definition) => {
    if (!definition.icon) return;

    expect(
      isRegisteredIcon(definition.icon.name),
      `Unknown icon "${definition.icon.name}" for ${definition.id}`,
    ).toBe(true);

    if (definition.icon.color !== undefined) {
      expect(definition.icon.color).toMatch(/^#[0-9a-f]{6}([0-9a-f]{2})?$/i);
    }
  });
});
