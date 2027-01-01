<?php

declare(strict_types=1);

namespace Glodvaka\Api\Membership;

use DateTimeImmutable;

final readonly class AccountMembership
{
  public function __construct(
    public bool $patreonConnected,
    public MembershipStatus $status,
    public ?DateTimeImmutable $verifiedAt,
    // Internal upper bound for a complimentary entitlement. A future signed
    // offline entitlement must never extend beyond this date.
    public ?DateTimeImmutable $expiresAt = null,
  )
  {
  }
}
