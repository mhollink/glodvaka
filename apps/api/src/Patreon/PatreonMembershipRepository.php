<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

use DateTimeImmutable;
use DateTimeZone;
use Glodvaka\Api\Database\TransactionManager;
use PDO;

final readonly class PatreonMembershipRepository
{
  public function __construct(
    private PDO $pdo,
    private TransactionManager $transactions,
  )
  {
  }

  /** @param list<PatreonMembership> $members */
  public function replaceSnapshot(string $campaignId, array $members, DateTimeImmutable $verifiedAt): void
  {
    $timestamp = $verifiedAt->setTimezone(new DateTimeZone('UTC'))->format('Y-m-d H:i:s.v');

    $this->transactions->execute(function () use ($campaignId, $members, $timestamp): void {
      $delete = $this->pdo->prepare('DELETE FROM patreon_memberships WHERE campaign_id = ?');
      $delete->execute([$campaignId]);

      $insert = $this->pdo->prepare('
        INSERT INTO patreon_memberships
          (campaign_id, patreon_user_id, patreon_member_id, patron_status, entitled_tier_ids, verified_at)
        VALUES (?, ?, ?, ?, ?, ?)
      ');
      foreach ($members as $member) {
        $insert->execute([
          $campaignId,
          $member->patreonUserId,
          $member->patreonMemberId,
          $member->patronStatus,
          json_encode($member->entitledTierIds, JSON_THROW_ON_ERROR),
          $timestamp,
        ]);
      }

      $sync = $this->pdo->prepare('
        INSERT INTO patreon_membership_sync (campaign_id, snapshot_verified_at) VALUES (?, ?)
        ON DUPLICATE KEY UPDATE snapshot_verified_at = VALUES(snapshot_verified_at)
      ');
      $sync->execute([$campaignId, $timestamp]);
    });
  }

  public function findByPatreonUserId(string $campaignId, string $patreonUserId): ?PatreonMembership
  {
    $statement = $this->pdo->prepare('
      SELECT patreon_user_id, patreon_member_id, patron_status, entitled_tier_ids
      FROM patreon_memberships WHERE campaign_id = ? AND patreon_user_id = ?
    ');
    $statement->execute([$campaignId, $patreonUserId]);
    $row = $statement->fetch(PDO::FETCH_ASSOC);
    if ($row === false) return null;

    $tiers = json_decode((string)$row['entitled_tier_ids'], true, 512, JSON_THROW_ON_ERROR);
    if (!is_array($tiers) || !array_is_list($tiers)) {
      throw new PatreonException('patreon_membership_data_invalid', 503);
    }
    $tierIds = [];
    foreach ($tiers as $tier) {
      if (!is_string($tier)) throw new PatreonException('patreon_membership_data_invalid', 503);
      $tierIds[] = $tier;
    }

    return new PatreonMembership(
      (string)$row['patreon_user_id'],
      (string)$row['patreon_member_id'],
      $row['patron_status'] === null ? null : (string)$row['patron_status'],
      $tierIds,
    );
  }

  public function snapshotVerifiedAt(string $campaignId): ?DateTimeImmutable
  {
    $statement = $this->pdo->prepare('
      SELECT snapshot_verified_at FROM patreon_membership_sync WHERE campaign_id = ?
    ');
    $statement->execute([$campaignId]);
    $value = $statement->fetchColumn();

    return $value === false ? null : new DateTimeImmutable((string)$value, new DateTimeZone('UTC'));
  }
}
