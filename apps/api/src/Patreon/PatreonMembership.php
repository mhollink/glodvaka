<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

final readonly class PatreonMembership
{
  /** @param list<string> $entitledTierIds */
  public function __construct(
    public string $patreonUserId,
    public string $patreonMemberId,
    public ?string $patronStatus,
    public array $entitledTierIds,
  )
  {
  }

  /** @param list<string> $eligibleTierIds */
  public function hasEligibleTier(array $eligibleTierIds): bool
  {
    // Entitlement, not price, historic payments or the name of the tier.
    foreach ($this->entitledTierIds as $tierId) {
      if (in_array($tierId, $eligibleTierIds, true)) return true;
    }

    return false;
  }

  public static function fromResource(mixed $resource): self
  {
    if (!$resource instanceof \stdClass || ($resource->type ?? null) !== 'member' ||
      !self::validId($resource->id ?? null)) {
      throw new PatreonException('patreon_provider_error', 502);
    }

    $attributes = $resource->attributes ?? null;
    $relationships = $resource->relationships ?? null;
    if (!$attributes instanceof \stdClass || !property_exists($attributes, 'patron_status') ||
      !$relationships instanceof \stdClass) {
      throw new PatreonException('patreon_provider_error', 502);
    }

    $status = $attributes->patron_status;
    if ($status !== null && (!is_string($status) || strlen($status) > 64)) {
      throw new PatreonException('patreon_provider_error', 502);
    }

    $user = $relationships->user->data ?? null;
    $tiers = $relationships->currently_entitled_tiers->data ?? null;
    if (!$user instanceof \stdClass || ($user->type ?? null) !== 'user' ||
      !self::validId($user->id ?? null) || !is_array($tiers)) {
      throw new PatreonException('patreon_provider_error', 502);
    }

    $tierIds = [];
    foreach ($tiers as $tier) {
      if (!$tier instanceof \stdClass || ($tier->type ?? null) !== 'tier' ||
        !self::validId($tier->id ?? null)) {
        throw new PatreonException('patreon_provider_error', 502);
      }
      if (!in_array($tier->id, $tierIds, true)) $tierIds[] = $tier->id;
    }

    return new self($user->id, $resource->id, $status, $tierIds);
  }

  /** @phpstan-assert-if-true string $value */
  private static function validId(mixed $value): bool
  {
    return is_string($value) && strlen($value) <= 255 &&
      preg_match('/\A[a-zA-Z0-9_-]+\z/', $value) === 1;
  }
}
