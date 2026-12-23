import type { QuestStatusRequirement } from "@glodvaka/domain";
import { questComplete } from "../quest-start-requirements";
import { troubleInThePasture } from "./007-trouble-in-the-pasture";

export function tutorialCompleted(): QuestStatusRequirement {
  return {
    ...questComplete(troubleInThePasture),
    description: "Complete the Goldvale introduction.",
  };
}
