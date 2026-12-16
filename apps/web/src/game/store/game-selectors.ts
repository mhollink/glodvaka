import { gameContent } from "@glodvaka/content";
import {
  experienceForLevel,
  experienceForSkill,
  levelForSkill,
  MAX_SKILL_LEVEL,
  maxHitpointsForCharacter,
  type SkillId,
  usedInventorySlots,
} from "@glodvaka/domain";
import { getEquipmentAccessError } from "@glodvaka/engine";
import type { GameStore } from "@/game";

// Game

export const selectGame = (state: GameStore) => state.game;

// Runtime

export const selectGameStatus = (state: GameStore) => state.status;

export const selectRuntimeError = (state: GameStore) => state.runtimeError;

export const selectStorageError = (state: GameStore) => state.storageError;

/// Save recovery

export const selectRecoveryNotice = (state: GameStore) => state.recoveryNotice;

export const selectDismissRecoveryNotice = (state: GameStore) =>
  state.dismissRecoveryNotice;

// Offline progression

export const selectOfflineReport = (state: GameStore) => state.offlineReport;

export const selectDismissOfflineReport = (state: GameStore) =>
  state.dismissOfflineReport;

// Character

export const selectCharacter = (state: GameStore) => state.game?.character;

export const selectNodeId = (state: GameStore) => state.game?.character.nodeId;

export const selectLocationId = (state: GameStore) =>
  state.game?.character.locationId;

// Hitpoints

export const selectHitpoints = (state: GameStore) =>
  state.game?.character.currentHitpoints;

export const selectMaxHitpoints = (state: GameStore) => {
  const character = state.game?.character;

  return character ? maxHitpointsForCharacter(character) : undefined;
};

// Equipment

export const selectEquipment = (state: GameStore) =>
  state.game?.character.equipment;

export const selectEquipmentAccessError = (state: GameStore): string | null =>
  state.game
    ? getEquipmentAccessError(state.game, gameContent)
    : "The game is not ready.";

// Currency

export const selectCoins = (state: GameStore) => state.game?.character.coins;

// Inventory

export const selectBackpack = (state: GameStore) =>
  state.game?.character.backpack;

export const selectBackpackCapacity = (state: GameStore) =>
  state.game?.character.backpack.capacity;

export const selectUsedBackpackSlots = (state: GameStore) => {
  const backpack = state.game?.character.backpack;

  return backpack ? usedInventorySlots(backpack) : undefined;
};

// Bank

export const selectBank = (state: GameStore) => state.game?.bank;

// Skills

export const selectSkills = (state: GameStore) => state.game?.character.skills;

export const selectSkillExperience =
  (skillId: SkillId) => (state: GameStore) => {
    const skills = state.game?.character.skills;

    return skills ? experienceForSkill(skills, skillId) : undefined;
  };

export const selectSkillLevel = (skillId: SkillId) => (state: GameStore) => {
  const skills = state.game?.character.skills;

  return skills ? levelForSkill(skills, skillId) : undefined;
};

export const selectTotalSkillLevel = (state: GameStore) => {
  const skills = selectSkills(state);

  if (!skills) return undefined;

  return Object.values(gameContent.skills).reduce(
    (total, skill) => total + levelForSkill(skills, skill.id),
    0,
  );
};

export const selectTotalExperience = (state: GameStore) => {
  const skills = selectSkills(state);

  if (!skills) return undefined;

  return Object.values(gameContent.skills).reduce(
    (total, skill) => total + experienceForSkill(skills, skill.id),
    0,
  );
};

export const selectOverallMasteryProgress = (state: GameStore) => {
  const skills = selectSkills(state);

  if (!skills) return undefined;

  const definedSkills = Object.values(gameContent.skills);
  if (definedSkills.length === 0) return 0;

  const masteryThreshold = experienceForLevel(MAX_SKILL_LEVEL);
  const earnedExperience = definedSkills.reduce(
    (total, skill) =>
      total + Math.min(experienceForSkill(skills, skill.id), masteryThreshold),
    0,
  );

  return (earnedExperience / (definedSkills.length * masteryThreshold)) * 100;
};

export const selectMasteredSkillCount = (state: GameStore) => {
  const skills = selectSkills(state);

  if (!skills) return undefined;

  return Object.values(gameContent.skills).filter(
    (skill) => levelForSkill(skills, skill.id) === MAX_SKILL_LEVEL,
  ).length;
};

// Activity

export const selectActiveActivity = (state: GameStore) =>
  state.game?.activeActivity;

// Travel

export const selectStandaloneTravel = (state: GameStore) =>
  state.game?.standaloneTravel;

export const selectTravelTo = (state: GameStore) => state.travelTo;

export const selectHasActiveOperation = (state: GameStore): boolean =>
  state.game?.activeActivity?.status === "running" ||
  state.game?.standaloneTravel !== undefined;

export const selectActiveRouteId = (state: GameStore): string | undefined => {
  const travel =
    state.game?.standaloneTravel?.travel ??
    (state.game?.activeActivity?.status === "running"
      ? state.game.activeActivity.travel
      : null);

  return travel?.legs[travel.index]?.routeId;
};

// Errors

export const selectCommandError = (state: GameStore) => state.commandError;

// Death

export const selectDeathNotice = (state: GameStore) => state.deathNotice;

export const selectDismissDeathNotice = (state: GameStore) =>
  state.dismissDeathNotice;

// Actions

export const selectDispatch = (state: GameStore) => state.dispatch;

export const selectStartActivity = (state: GameStore) => state.startActivity;

export const selectStopActivity = (state: GameStore) => state.stopActivity;

export const selectDismissCommandError = (state: GameStore) =>
  state.dismissCommandError;
