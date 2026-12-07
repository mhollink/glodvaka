import type { GameContent } from "@glodvaka/content";

export interface EffectContext {
  readonly content: GameContent;
  readonly npcId?: string;
}
