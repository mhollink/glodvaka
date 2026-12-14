import type { MerchantDefinition } from "@glodvaka/domain";
import { birchHandle } from "../items/birch-handle";
import { birchLog } from "../items/birch-log";
import { birchPlank } from "../items/birch-plank";
import { birchShield } from "../items/birch-shield";
import { elderwoodHandle } from "../items/elderwood-handle";
import { elderwoodLog } from "../items/elderwood-log";
import { elderwoodPlank } from "../items/elderwood-plank";
import { elderwoodShield } from "../items/elderwood-shield";
import { ironwoodHandle } from "../items/ironwood-handle";
import { ironwoodLog } from "../items/ironwood-log";
import { ironwoodPlank } from "../items/ironwood-plank";
import { ironwoodShield } from "../items/ironwood-shield";
import { oakHandle } from "../items/oak-handle";
import { oakLog } from "../items/oak-log";
import { oakPlank } from "../items/oak-plank";
import { oakShield } from "../items/oak-shield";
import { pineHandle } from "../items/pine-handle";
import { pineLog } from "../items/pine-log";
import { pinePlank } from "../items/pine-plank";
import { pineShield } from "../items/pine-shield";
import { reinforcedBirchShield } from "../items/reinforced-birch-shield";
import { reinforcedElderwoodShield } from "../items/reinforced-elderwood-shield";
import { reinforcedIronwoodShield } from "../items/reinforced-ironwood-shield";
import { reinforcedOakShield } from "../items/reinforced-oak-shield";
import { reinforcedPineShield } from "../items/reinforced-pine-shield";
import { reinforcedWillowShield } from "../items/reinforced-willow-shield";
import { reinforcedYewShield } from "../items/reinforced-yew-shield";
import { willowHandle } from "../items/willow-handle";
import { willowLog } from "../items/willow-log";
import { willowPlank } from "../items/willow-plank";
import { willowShield } from "../items/willow-shield";
import { yewHandle } from "../items/yew-handle";
import { yewLog } from "../items/yew-log";
import { yewPlank } from "../items/yew-plank";
import { yewShield } from "../items/yew-shield";
import { halvard } from "../npcs/goldvale/halvard/npc";

export const halvardMerchant = {
  id: "halvard-merchant",
  npcId: halvard.id,
  buys: [
    birchLog.id,
    birchPlank.id,
    birchShield.id,
    elderwoodLog.id,
    elderwoodPlank.id,
    elderwoodShield.id,
    ironwoodLog.id,
    ironwoodPlank.id,
    ironwoodShield.id,
    oakLog.id,
    oakPlank.id,
    oakShield.id,
    pineLog.id,
    pinePlank.id,
    pineShield.id,
    reinforcedBirchShield.id,
    reinforcedElderwoodShield.id,
    reinforcedIronwoodShield.id,
    reinforcedOakShield.id,
    reinforcedPineShield.id,
    reinforcedWillowShield.id,
    reinforcedYewShield.id,
    willowLog.id,
    willowPlank.id,
    willowShield.id,
    yewLog.id,
    yewPlank.id,
    yewShield.id,
    birchHandle.id,
    oakHandle.id,
    willowHandle.id,
    pineHandle.id,
    yewHandle.id,
    ironwoodHandle.id,
    elderwoodHandle.id,
  ],
  sells: [birchLog.id, birchPlank.id, birchHandle.id, oakLog.id, oakPlank.id],
} satisfies MerchantDefinition;
