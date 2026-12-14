import type { MerchantDefinition } from "@glodvaka/domain";
import { bearClaw } from "../items/bear-claw";
import { bearPelt } from "../items/bear-pelt";
import { boarHide } from "../items/boar-hide";
import { boarTusk } from "../items/boar-tusk";
import { bones } from "../items/bones";
import { cowhide } from "../items/cowhide";
import { feather } from "../items/feather";
import { leatherBoots } from "../items/leather-boots";
import { rawBearMeat } from "../items/raw-bear-meat";
import { rawBeef } from "../items/raw-beef";
import { rawChicken } from "../items/raw-chicken";
import { rawPork } from "../items/raw-pork";
import { spiderSilk } from "../items/spider-silk";
import { trollHide } from "../items/troll-hide";
import { wolfFang } from "../items/wolf-fang";
import { wolfPelt } from "../items/wolf-pelt";
import { orm } from "../npcs/frosthollow/orm/npc";

export const ormMerchant = {
  id: "orm-merchant",
  npcId: orm.id,
  buys: [
    cowhide.id,
    wolfPelt.id,
    boarHide.id,
    bearPelt.id,
    trollHide.id,
    spiderSilk.id,
    wolfFang.id,
    boarTusk.id,
    bearClaw.id,
    rawChicken.id,
    rawBeef.id,
    rawPork.id,
    rawBearMeat.id,
    feather.id,
    bones.id,
    leatherBoots.id,
  ],
  sells: [cowhide.id, wolfPelt.id, rawPork.id],
} satisfies MerchantDefinition;
