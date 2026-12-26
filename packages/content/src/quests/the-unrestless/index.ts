import type { QuestDefinition } from "@glodvaka/domain";
import { beneathTheTide } from "./beneath-the-tide";
import { echoesOfTheFallen } from "./echoes-of-the-fallen";
import { forgottenRites } from "./forgotten-rites";
import { theDeadShallRest } from "./the-dead-shall-rest";
import { whatTheSeaKeeps } from "./what-the-sea-keeps";

export const theUnrestless = [
  theDeadShallRest,
  forgottenRites,
  echoesOfTheFallen,
  whatTheSeaKeeps,
  beneathTheTide,
] satisfies QuestDefinition[];
