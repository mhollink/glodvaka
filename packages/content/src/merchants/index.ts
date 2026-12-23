import type { MerchantDefinition } from "@glodvaka/domain";
import { aBurdenWorthCarrying } from "../quests/other/a-burden-worth-carrying";
import { questComplete } from "../quests/quest-start-requirements";
import { tutorialCompleted } from "../quests/tutorials";
import { alfhildMerchant } from "./alfhild";
import { aslakMerchant } from "./aslak";
import { bergitMerchant } from "./bergit";
import { eirikrMerchant } from "./eirik";
import { eydunMerchant } from "./eydun";
import { hakonMerchant } from "./hakon";
import { haldorMerchant } from "./haldor";
import { halvardMerchant } from "./halvard";
import { heddaMerchant } from "./hedda";
import { hildurMerchant } from "./hildur";
import { ingaMerchant } from "./inga";
import { kolbeinMerchant } from "./kolbein";
import { nannaMerchant } from "./nanna";
import { oddvarMerchant } from "./oddvar";
import { ormMerchant } from "./orm";
import { signeMerchant } from "./signe";

const merchantDefinitions: MerchantDefinition[] = [
  haldorMerchant,
  ingaMerchant,
  halvardMerchant,
  eirikrMerchant,
  oddvarMerchant,
  aslakMerchant,
  ormMerchant,
  kolbeinMerchant,
  heddaMerchant,
  hakonMerchant,
  bergitMerchant,
  alfhildMerchant,
  hildurMerchant,
  nannaMerchant,
  eydunMerchant,
  signeMerchant,
];

export const merchants = merchantDefinitions.map(
  (merchant): MerchantDefinition => ({
    ...merchant,
    requirements: [
      questComplete(aBurdenWorthCarrying),
      ...(merchant.requirements ?? []),
    ],
  }),
);
