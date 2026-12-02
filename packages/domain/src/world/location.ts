import type {WorldNodeDefinition} from "./node";

export type LocationFacility =
    | "bank"
    | "hearth"
    | "forge"
    | "sawmill"
    | "mill"
    | "workshop"
    | "tannery"
    | "kiln"
    | "loom"
    | "tavern"
    | "smokehouse"
    | "marketplace"
    | "brewery"
    | "altar"
    | "runeforge";

export interface LocationDefinition extends WorldNodeDefinition {
    readonly facilities?: readonly LocationFacility[];
}
