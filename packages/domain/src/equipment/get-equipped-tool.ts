import type { ItemDefinition, ItemId } from "../items/item-definition";
import type { Equipment } from "./equipment";
import type { ToolEquipmentDefinition, ToolType } from "./equipment-definition";

export function getEquippedTool(
  equipment: Equipment,
  requiredTool: ToolType | undefined,
  items: Readonly<Record<ItemId, ItemDefinition>>,
): ToolEquipmentDefinition | undefined {
  if (!requiredTool) return undefined;

  const itemId = equipment[requiredTool];
  const definition = itemId ? items[itemId]?.equipment : undefined;

  return definition?.kind === "tool" && definition.slot === requiredTool
    ? definition
    : undefined;
}
