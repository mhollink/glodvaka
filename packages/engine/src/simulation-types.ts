import type {
  CombatFoodConfiguration,
  CombatStyle,
  EquipmentSlot,
  EquipmentSource,
  GameSave,
  ItemId,
  MerchantId,
} from "@glodvaka/domain";

export interface SimulationSummary {
  readonly completedActions: number;
  readonly coinsGained: number;
  readonly itemsGained: Readonly<Record<string, number>>;
  readonly itemsConsumed: Readonly<Record<string, number>>;
  readonly experienceGained: Readonly<Record<string, number>>;
  readonly bankTrips: number;
  readonly itemsBanked: Readonly<Record<string, number>>;
}

export interface ActivityBlockedEvent {
  readonly type: "ACTIVITY_BLOCKED";
  readonly nodeId: string;
  readonly activityId: string;
  readonly timestamp: number;
  readonly reason:
    | "INVENTORY_FULL"
    | "BANK_UNAVAILABLE"
    | "INSUFFICIENT_MATERIALS"
    | "OUT_OF_FOOD";
}

export interface PlayerDefeatedEvent {
  readonly type: "PLAYER_DEFEATED";
  readonly nodeId: string;
  readonly activityId: string;
  readonly monsterId: string;
  readonly timestamp: number;
  readonly respawnLocationId: string;
}

export type GameEvent = ActivityBlockedEvent | PlayerDefeatedEvent;

export interface SimulationResult {
  readonly state: GameSave;
  readonly events: readonly GameEvent[];
  readonly summary: SimulationSummary;
}

export type GameCommand =
  | {
      readonly type: "START_ACTIVITY";
      readonly nodeId: string;
      readonly activityId: string;
      readonly food?: CombatFoodConfiguration;
      readonly combatStyle?: CombatStyle;
    }
  | { readonly type: "STOP_ACTIVITY" }
  | {
      readonly type: "TRAVEL";
      readonly nodeId: string;
    }
  | {
      readonly type: "INTERACT_WITH_NPC";
      readonly npcId: string;
      readonly choice?: {
        readonly dialogueNodeId: string;
        readonly choiceIndex: number;
      };
    }
  | {
      readonly type: "BUY_BACKPACK_UPGRADE";
      readonly merchantId: MerchantId;
      readonly capacity: number;
    }
  | {
      readonly type: "BUY_ITEM";
      readonly merchantId: MerchantId;
      readonly itemId: ItemId;
      readonly quantity: number;
    }
  | {
      readonly type: "SELL_ITEM";
      readonly merchantId: MerchantId;
      readonly itemId: ItemId;
      readonly quantity: number;
    }
  | {
      readonly type: "EQUIP_ITEM";
      readonly itemId: ItemId;
      readonly source?: EquipmentSource;
    }
  | {
      readonly type: "UNEQUIP_ITEM";
      readonly slot: EquipmentSlot;
    };
