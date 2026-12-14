import type { MerchantDefinition } from "@glodvaka/domain";
import { ancientAmulet } from "../items/ancient-amulet";
import { ashenGreatSword } from "../items/ashen-great-sword";
import { ashenKingsCuirass } from "../items/ashen-kings-cuirass";
import { drownedAmulet } from "../items/drowned-amulet";
import { eternalEmber } from "../items/eternal-ember";
import { frostboundGreatShield } from "../items/frostbound-great-shield";
import { frostboundRing } from "../items/frostbound-ring";
import { heartOfWinter } from "../items/heart-of-winter";
import { huldrasCrown } from "../items/huldras-crown";
import { infernalCuirass } from "../items/infernal-cuirass";
import { jotunnBattleaxe } from "../items/jotunn-battleaxe";
import { mountainKingsGreatBattleaxe } from "../items/mountain-kings-great-battleaxe";
import { outlawSignetRing } from "../items/outlaw-signet-ring";
import { raidersRing } from "../items/raiders-ring";
import { rootOfYggdrasil } from "../items/root-of-yggdrasil";
import { runeFragment } from "../items/rune-fragment";
import { runicBlade } from "../items/runic-blade";
import { runicCore } from "../items/runic-core";
import { stoneheartRing } from "../items/stoneheart-ring";
import { uncutAmethyst } from "../items/uncut-amethyst";
import { uncutEmberstone } from "../items/uncut-emberstone";
import { uncutEmerald } from "../items/uncut-emerald";
import { uncutGarnet } from "../items/uncut-garnet";
import { uncutHrimstone } from "../items/uncut-hrimstone";
import { uncutJasper } from "../items/uncut-jasper";
import { uncutRuby } from "../items/uncut-ruby";
import { uncutSapphire } from "../items/uncut-sapphire";
import { woodlandAmulet } from "../items/woodland-amulet";
import { worldbreaker } from "../items/worldbreaker";
import { nanna } from "../npcs/eldermoor/nanna/npc";

export const nannaMerchant = {
  id: "nanna-merchant",
  npcId: nanna.id,
  buys: [
    uncutRuby.id,
    uncutSapphire.id,
    uncutGarnet.id,
    uncutJasper.id,
    uncutEmerald.id,
    uncutAmethyst.id,
    uncutHrimstone.id,
    uncutEmberstone.id,
    ancientAmulet.id,
    outlawSignetRing.id,
    raidersRing.id,
    drownedAmulet.id,
    frostboundRing.id,
    woodlandAmulet.id,
    stoneheartRing.id,
    heartOfWinter.id,
    huldrasCrown.id,
    jotunnBattleaxe.id,
    runicBlade.id,
    ashenGreatSword.id,
    infernalCuirass.id,
    mountainKingsGreatBattleaxe.id,
    frostboundGreatShield.id,
    worldbreaker.id,
    ashenKingsCuirass.id,
    runeFragment.id,
    runicCore.id,
    eternalEmber.id,
    rootOfYggdrasil.id,
  ],
  sells: [uncutGarnet.id, uncutJasper.id],
} satisfies MerchantDefinition;
