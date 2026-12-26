import type { QuestDefinition } from "@glodvaka/domain";
import { againstTheirNature } from "./against-their-nature";
import { beneathTheRoots } from "./beneath-the-roots";
import { howlsInTheFrost } from "./howls-in-the-frost";
import { theTwistedWilds } from "./the-twisted-wilds";
import { wolvesAtTheGate } from "./wolves-at-the-gate";

export const anUnnaturalHunger = [
  wolvesAtTheGate,
  againstTheirNature,
  howlsInTheFrost,
  beneathTheRoots,
  theTwistedWilds,
] satisfies QuestDefinition[];
