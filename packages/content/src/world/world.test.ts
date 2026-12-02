import { describe, expect, it } from "vitest";
import { locations } from "./index";

describe("World", () => {
    describe("Settlement facilities", () => {
        it.each(locations)(
            "$name has between one and two facilities",
            ({ facilities = [] }) => {
                expect(facilities.length).toBeGreaterThanOrEqual(1);
                expect(facilities.length).toBeLessThanOrEqual(2);
            },
        );

        it.each(locations)(
            "$name has no duplicate facilities",
            ({ facilities = [] }) => {
                expect(new Set(facilities).size).toBe(facilities.length);
            },
        );

        it("has unique facility combinations across settlements", () => {
            const combinations = new Map<string, string>();

            for (const location of locations) {
                const facilities = location.facilities ?? [];

                if (facilities.length !== 2) continue;

                const combination = [...facilities].sort().join(",");
                const existing = combinations.get(combination);

                expect(
                    existing,
                    `${location.regionId}/${location.name} shares the facility combination ` +
                    `[${combination}] with ${existing}`,
                ).toBeUndefined();

                combinations.set(combination, location.name);
            }
        });
    });
});