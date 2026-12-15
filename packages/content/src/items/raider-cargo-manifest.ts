import type { ItemDefinition } from "@glodvaka/domain";

export const raiderCargoManifest = {
  id: "raider-cargo-manifest",
  name: "Raider Cargo Manifest",
  category: "artifact",
  description:
    "A stained list of shipments, with several destinations deliberately crossed out.",
  stackable: false,
  icon: { name: "rune", color: "#B7A58B" },
} satisfies ItemDefinition;
