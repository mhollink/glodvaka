import type { MonsterDefinition } from "@glodvaka/domain";
import { ancientFrostJotunn } from "./ancient-frost-jotunn";
import { ancientTreant } from "./ancient-treant";
import { ashHound } from "./ash-hound";
import { ashenMarksman } from "./ashen-marksman";
import { ashenWarlord } from "./ashen-warlord";
import { ashenWarrior } from "./ashen-warrior";
import { blackBear } from "./black-bear";
import { caveTroll } from "./cave-troll";
import { chicken } from "./chicken";
import { cinderElemental } from "./cinder-elemental";
import { coastalRaider } from "./coastal-raider";
import { corruptedWolf } from "./corrupted-wolf";
import { cow } from "./cow";
import { draugar } from "./draugar";
import { drownedSeer } from "./drowned-seer";
import { drownedWarrior } from "./drowned-warrior";
import { fireJotunn } from "./fire-jotunn";
import { forestSpider } from "./forest-spider";
import { forestWraith } from "./forest-wraith";
import { frostJotunn } from "./frost-jotunn";
import { frostWolf } from "./frost-wolf";
import { frostWraith } from "./frost-wraith";
import { giantCrab } from "./giant-crab";
import { giantSpider } from "./giant-spider";
import { greyWolf } from "./grey-wolf";
import { grjotarr } from "./grjotarr";
import { hrimnir } from "./hrimnir";
import { huldra } from "./huldra";
import { iceTroll } from "./ice-troll";
import { infernalGuardian } from "./infernal-guardian";
import { mountainBandit } from "./mountain-bandit";
import { mountainBear } from "./mountain-bear";
import { mountainWolf } from "./mountain-wolf";
import { outlaw } from "./outlaw";
import { outlawLeader } from "./outlaw-leader";
import { raiderArcher } from "./raider-archer";
import { raiderCaptain } from "./raider-captain";
import { rogueMiner } from "./rogue-miner";
import { runeGuardian } from "./rune-guardian";
import { skeleton } from "./skeleton";
import { snowBear } from "./snow-bear";
import { stoneGolem } from "./stone-golem";
import { thornGuardian } from "./thorn-guardian";
import { varkadr } from "./varkadr";
import { wildBoar } from "./wild-boar";
import { zombie } from "./zombie";
export const monsters = [
  blackBear,
  chicken,
  cow,
  draugar,
  greyWolf,
  outlaw,
  outlawLeader,
  skeleton,
  wildBoar,
  zombie,
  forestSpider,
  giantSpider,
  mountainWolf,
  mountainBear,
  rogueMiner,
  mountainBandit,
  caveTroll,
  stoneGolem,
  giantCrab,
  coastalRaider,
  raiderArcher,
  raiderCaptain,
  drownedWarrior,
  drownedSeer,
  frostWolf,
  snowBear,
  iceTroll,
  frostWraith,
  frostJotunn,
  ancientFrostJotunn,
  corruptedWolf,
  forestWraith,
  huldra,
  thornGuardian,
  ancientTreant,
  runeGuardian,
  ashHound,
  cinderElemental,
  ashenWarrior,
  ashenMarksman,
  ashenWarlord,
  fireJotunn,
  infernalGuardian,
  grjotarr,
  hrimnir,
  varkadr,
] satisfies MonsterDefinition[];
