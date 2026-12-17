import type { GameApplication } from "@/game/create-game-application";

export type RuntimeOwnership =
  | { readonly status: "checking" }
  | { readonly status: "blocked"; readonly error?: string }
  | { readonly status: "acquiring" }
  | { readonly status: "releasing" }
  | {
      readonly status: "active";
      readonly runtime: GameApplication;
      readonly error?: string;
    }
  | { readonly status: "error"; readonly error: string };
