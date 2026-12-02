import type { ProductionActivityDefinition } from "@glodvaka/domain";

export const cookCloudberryPie = {
  id: "cook-cloudberry-pie",
  kind: "production",
  name: "Cook Cloudberry Pie",
  skillId: "cooking",
  durationMs: 18000,
  experiencePerAction: 28,
  requiredFacility: ["hearth"],
  requirements: [
    {
      skillId: "cooking",
      level: 26,
    },
  ],
  inputs: [
    {
      itemId: "flour",
      quantity: 1,
    },
    {
      itemId: "cloudberries",
      quantity: 3,
    },
  ],
  outputs: [
    {
      itemId: "cloudberry-pie",
      quantity: 1,
    },
  ],
} satisfies ProductionActivityDefinition;
