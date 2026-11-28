import { gameContent } from "@runemark/content";
import type { ItemId } from "@runemark/domain";
import { GameIcon } from "../icons/GameIcon";

interface Props {
  readonly itemId: ItemId;
  readonly size?: number | string;
  readonly decorative?: boolean;
}

export function ItemIcon({ itemId, size = 24, decorative = true }: Props) {
  const item = gameContent.items[itemId];

  return (
    <GameIcon
      icon={item?.icon}
      size={size}
      {...(!decorative ? { label: item?.name ?? itemId } : {})}
    />
  );
}
