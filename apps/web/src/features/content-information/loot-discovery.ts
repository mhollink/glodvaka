import type { GameContent } from "@glodvaka/content";
import type { ItemId, LootNode } from "@glodvaka/domain";

/** An item's chance of appearing at least once in a single loot roll. */
export interface LootDropInformation {
  readonly itemId: ItemId;
  readonly probability: number;
  readonly minQuantity: number;
  readonly maxQuantity: number;
  readonly guaranteed: boolean;
}

export type CurrencyDropInformation = Omit<LootDropInformation, "itemId">;

type QuantityDistribution = ReadonlyMap<number, number>;

function addProbability(
  distribution: Map<number, number>,
  quantity: number,
  probability: number,
): void {
  distribution.set(quantity, (distribution.get(quantity) ?? 0) + probability);
}

/** Collect even rare drops, including drops hidden inside shared tables. */
function collectItems(
  node: LootNode,
  content: GameContent,
  items: Set<ItemId>,
  visited: ReadonlySet<string> = new Set(),
): void {
  switch (node.kind) {
    // Quest-exclusive drops are deliberately not advertised in public loot lists.
    case "quest-item":
    case "nothing":
    case "currency":
      return;
    case "fixed":
      for (const drop of node.drops) items.add(drop.itemId);
      return;
    case "table": {
      const table = content.lootTables[node.tableId];
      if (!table || visited.has(node.tableId)) {
        throw new Error(`Unknown or circular loot table: ${node.tableId}`);
      }
      collectItems(table, content, items, new Set([...visited, node.tableId]));
      return;
    }
    case "conditional":
      collectItems(node.success, content, items, visited);
      if (node.oneIn > 1) collectItems(node.failure, content, items, visited);
      return;
    case "weighted":
      for (const entry of node.entries) {
        if (entry.weight > 0)
          collectItems(entry.reward, content, items, visited);
      }
      return;
    case "all":
      for (const reward of node.rewards) {
        collectItems(reward, content, items, visited);
      }
  }
}

/** Exact marginal quantity distribution for one item, across all loot-node kinds. */
function distributionFor(
  node: LootNode,
  itemId: ItemId | null,
  content: GameContent,
  visited: ReadonlySet<string> = new Set(),
): QuantityDistribution {
  switch (node.kind) {
    case "quest-item":
    case "nothing":
      return new Map([[0, 1]]);
    case "currency":
      return new Map([[itemId === null ? node.amount : 0, 1]]);
    case "fixed":
      if (itemId === null) return new Map([[0, 1]]);
      return new Map([
        [
          node.drops
            .filter((drop) => drop.itemId === itemId)
            .reduce((sum, drop) => sum + drop.quantity, 0),
          1,
        ],
      ]);
    case "table": {
      const table = content.lootTables[node.tableId];
      if (!table || visited.has(node.tableId)) {
        throw new Error(`Unknown or circular loot table: ${node.tableId}`);
      }
      return distributionFor(
        table,
        itemId,
        content,
        new Set([...visited, node.tableId]),
      );
    }
    case "conditional": {
      if (!Number.isSafeInteger(node.oneIn) || node.oneIn < 1) {
        throw new RangeError("Invalid conditional loot probability");
      }
      const result = new Map<number, number>();
      const successChance = 1 / node.oneIn;
      for (const [quantity, chance] of distributionFor(
        node.success,
        itemId,
        content,
        visited,
      )) {
        addProbability(result, quantity, chance * successChance);
      }
      if (node.oneIn > 1) {
        for (const [quantity, chance] of distributionFor(
          node.failure,
          itemId,
          content,
          visited,
        )) {
          addProbability(result, quantity, chance * (1 - successChance));
        }
      }
      return result;
    }
    case "weighted": {
      const total = node.entries.reduce((sum, entry) => sum + entry.weight, 0);
      if (total <= 0) throw new RangeError("Invalid loot table weight");
      const result = new Map<number, number>();
      for (const entry of node.entries) {
        if (entry.weight <= 0) continue;
        for (const [quantity, chance] of distributionFor(
          entry.reward,
          itemId,
          content,
          visited,
        )) {
          addProbability(result, quantity, (chance * entry.weight) / total);
        }
      }
      return result;
    }
    case "all": {
      let combined: QuantityDistribution = new Map([[0, 1]]);
      for (const reward of node.rewards) {
        const next = new Map<number, number>();
        for (const [leftQuantity, leftChance] of combined) {
          for (const [rightQuantity, rightChance] of distributionFor(
            reward,
            itemId,
            content,
            visited,
          )) {
            addProbability(
              next,
              leftQuantity + rightQuantity,
              leftChance * rightChance,
            );
          }
        }
        combined = next;
      }
      return combined;
    }
  }
}

/** Uses the same fixed/conditional/weighted/all/table semantics as resolveLoot. */
export function getLootDropInformation(
  node: LootNode,
  content: GameContent,
): readonly LootDropInformation[] {
  const itemIds = new Set<ItemId>();
  collectItems(node, content, itemIds);

  const drops: LootDropInformation[] = [];
  for (const itemId of itemIds) {
    const distribution = distributionFor(node, itemId, content);
    const nonZero = [...distribution].filter(
      ([quantity, chance]) => quantity > 0 && chance > 0,
    );
    if (nonZero.length === 0) continue;

    const probability = nonZero.reduce((sum, [, chance]) => sum + chance, 0);
    drops.push({
      itemId,
      probability: Math.min(1, probability),
      minQuantity: Math.min(...nonZero.map(([quantity]) => quantity)),
      maxQuantity: Math.max(...nonZero.map(([quantity]) => quantity)),
      guaranteed: (distribution.get(0) ?? 0) < 1e-12,
    });
  }

  return drops.sort(
    (left, right) =>
      right.probability - left.probability ||
      (content.items[left.itemId]?.name ?? left.itemId).localeCompare(
        content.items[right.itemId]?.name ?? right.itemId,
      ),
  );
}

export function formatDropChance(probability: number): string {
  const percentage = probability * 100;
  if (probability >= 1 - 1e-12) return "Guaranteed";
  if (percentage >= 1) return `${Number(percentage.toFixed(2))}%`;
  return `${Number(percentage.toPrecision(3))}%`;
}

export function formatDropQuantity(
  drop: Pick<LootDropInformation, "minQuantity" | "maxQuantity">,
): string {
  return drop.minQuantity === drop.maxQuantity
    ? `×${drop.minQuantity}`
    : `×${drop.minQuantity}–${drop.maxQuantity}`;
}

/** Coins are currency rather than an inventory item and use the same loot tree. */
export function getCurrencyDropInformation(
  node: LootNode,
  content: GameContent,
): CurrencyDropInformation | null {
  const distribution = distributionFor(node, null, content);
  const nonZero = [...distribution].filter(
    ([quantity, chance]) => quantity > 0 && chance > 0,
  );
  if (nonZero.length === 0) return null;

  const probability = nonZero.reduce((sum, [, chance]) => sum + chance, 0);
  return {
    probability: Math.min(1, probability),
    minQuantity: Math.min(...nonZero.map(([quantity]) => quantity)),
    maxQuantity: Math.max(...nonZero.map(([quantity]) => quantity)),
    guaranteed: (distribution.get(0) ?? 0) < 1e-12,
  };
}
