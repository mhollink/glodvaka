<?php

declare(strict_types=1);

namespace Glodvaka\Api\Membership;

use DateTimeImmutable;

/**
 * Consistent account and membership state read from the database.
 */
final readonly class MembershipSnapshot
{
  /** @param list<string>|null $patreonTierIds Null indicates invalid membership data. */
  public function __construct(
    public bool $patreonConnected,
    public ?DateTimeImmutable $grantGrantedAt,
    public ?DateTimeImmutable $grantExpiresAt,
    public ?DateTimeImmutable $patreonVerifiedAt,
    public ?array $patreonTierIds,
  )
  {
  }
}
