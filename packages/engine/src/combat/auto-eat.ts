export interface AutoEatResult {
  readonly hitpoints: number;
  readonly consumed: number;
}

export function autoEat(
  hitpoints: number,
  maxHitpoints: number,
  threshold: number,
  healing: number,
  availableFood: number,
): AutoEatResult {
  if (
    hitpoints <= 0 ||
    hitpoints >= maxHitpoints ||
    hitpoints > threshold ||
    availableFood <= 0
  ) {
    return {
      hitpoints,
      consumed: 0,
    };
  }

  const targetHitpoints = Math.min(maxHitpoints, threshold + 1);

  const requiredFood = Math.ceil((targetHitpoints - hitpoints) / healing);

  const consumed = Math.min(availableFood, requiredFood);

  return {
    hitpoints: Math.min(maxHitpoints, hitpoints + consumed * healing),
    consumed,
  };
}
