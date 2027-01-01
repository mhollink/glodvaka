<?php

declare(strict_types=1);

namespace Glodvaka\Api\Membership;

use DateTimeImmutable;

final class MembershipPolicy
{
  // Synchronization runs every 15 minutes. Allow one missed run before
  // treating Patreon information as unavailable.
  public const int SNAPSHOT_MAX_AGE_SECONDS = 30 * 60;

  /** @param list<string> $eligibleTierIds An empty list means configuration is unavailable. */
  public static function resolve(
    MembershipSnapshot $snapshot,
    array $eligibleTierIds,
    DateTimeImmutable $now,
  ): AccountMembership
  {
    // Complimentary memberships are independent of Patreon.
    if ($snapshot->grantGrantedAt !== null && $snapshot->grantGrantedAt <= $now &&
      ($snapshot->grantExpiresAt === null || $snapshot->grantExpiresAt > $now)) {
      return new AccountMembership(
        $snapshot->patreonConnected,
        MembershipStatus::Active,
        $now,
        $snapshot->grantExpiresAt,
      );
    }

    if (!$snapshot->patreonConnected) {
      return new AccountMembership(false, MembershipStatus::Inactive, $now);
    }

    $verifiedAt = $snapshot->patreonVerifiedAt;
    if ($eligibleTierIds === [] || $verifiedAt === null || $verifiedAt > $now ||
      $verifiedAt <= $now->sub(new \DateInterval('PT' . self::SNAPSHOT_MAX_AGE_SECONDS . 'S')) ||
      $snapshot->patreonTierIds === null) {
      return new AccountMembership(true, MembershipStatus::Unverifiable, $verifiedAt);
    }

    foreach ($snapshot->patreonTierIds as $tierId) {
      if (in_array($tierId, $eligibleTierIds, true)) {
        return new AccountMembership(true, MembershipStatus::Active, $verifiedAt);
      }
    }

    return new AccountMembership(true, MembershipStatus::Inactive, $verifiedAt);
  }
}
