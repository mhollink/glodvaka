<?php

declare(strict_types=1);

namespace Glodvaka\Api\Membership;

use DateTimeImmutable;
use DateTimeZone;
use JsonException;
use PDO;

final readonly class MembershipRepository
{
  public function __construct(private PDO $pdo)
  {
  }

  public function findByUserId(int $userId, string $campaignId): ?MembershipSnapshot
  {
    // One statement ensures the membership, connection and verification
    // timestamp belong to the same committed database snapshot.
    $statement = $this->pdo->prepare('
      SELECT pc.user_id AS connected_user_id,
             g.granted_at, g.expires_at,
             s.snapshot_verified_at, m.entitled_tier_ids
      FROM users u
      LEFT JOIN membership_grants g ON g.user_id = u.id
      LEFT JOIN patreon_connections pc ON pc.user_id = u.id
      LEFT JOIN patreon_membership_sync s ON s.campaign_id = :campaign_id
      LEFT JOIN patreon_memberships m
        ON m.campaign_id = s.campaign_id
        AND m.patreon_user_id = pc.patreon_user_id
      WHERE u.id = :user_id
    ');
    $statement->execute(['campaign_id' => $campaignId, 'user_id' => $userId]);

    $row = $statement->fetch(PDO::FETCH_ASSOC);
    if ($row === false) return null;

    return new MembershipSnapshot(
      patreonConnected: $row['connected_user_id'] !== null,
      grantGrantedAt: $this->date($row['granted_at']),
      grantExpiresAt: $this->date($row['expires_at']),
      patreonVerifiedAt: $this->date($row['snapshot_verified_at']),
      patreonTierIds: $this->tierIds($row['entitled_tier_ids']),
    );
  }

  private function date(mixed $value): ?DateTimeImmutable
  {
    return $value === null ? null : new DateTimeImmutable((string)$value, new DateTimeZone('UTC'));
  }

  /** @return list<string>|null */
  private function tierIds(mixed $value): ?array
  {
    // No corresponding member in a complete snapshot implies no tiers.
    if ($value === null) return [];
    if (!is_string($value)) return null;

    try {
      $tiers = json_decode($value, false, 512, JSON_THROW_ON_ERROR);
    } catch (JsonException) {
      return null;
    }
    if (!is_array($tiers)) return null;

    $result = [];
    foreach ($tiers as $tier) {
      if (!is_string($tier) || $tier === '') return null;
      $result[] = $tier;
    }

    return $result;
  }
}
