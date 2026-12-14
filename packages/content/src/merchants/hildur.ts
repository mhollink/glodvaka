import type { MerchantDefinition } from "@glodvaka/domain";
import { ashcap } from "../items/ashcap";
import { bilberries } from "../items/bilberries";
import { blackbriarBerries } from "../items/blackbriar-berries";
import { chanterelle } from "../items/chanterelle";
import { cloudberries } from "../items/cloudberries";
import { dulse } from "../items/dulse";
import { elderberries } from "../items/elderberries";
import { emberbloom } from "../items/emberbloom";
import { hrimleaf } from "../items/hrimleaf";
import { kelp } from "../items/kelp";
import { mooncap } from "../items/mooncap";
import { moonwort } from "../items/moonwort";
import { morel } from "../items/morel";
import { mugwort } from "../items/mugwort";
import { seaLettuce } from "../items/sea-lettuce";
import { silverleaf } from "../items/silverleaf";
import { spiritroot } from "../items/spiritroot";
import { valerian } from "../items/valerian";
import { yarrow } from "../items/yarrow";
import { hildur } from "../npcs/eldermoor/hildur/npc";

export const hildurMerchant = {
  id: "hildur-merchant",
  npcId: hildur.id,
  buys: [
    elderberries.id,
    bilberries.id,
    cloudberries.id,
    blackbriarBerries.id,
    chanterelle.id,
    morel.id,
    mooncap.id,
    ashcap.id,
    seaLettuce.id,
    dulse.id,
    kelp.id,
    yarrow.id,
    mugwort.id,
    valerian.id,
    silverleaf.id,
    moonwort.id,
    spiritroot.id,
    hrimleaf.id,
    emberbloom.id,
  ],
  sells: [
    elderberries.id,
    bilberries.id,
    chanterelle.id,
    yarrow.id,
    mugwort.id,
  ],
} satisfies MerchantDefinition;
