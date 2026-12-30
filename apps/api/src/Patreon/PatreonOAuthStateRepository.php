<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

use PDO;

final readonly class PatreonOAuthStateRepository
{
  public function __construct(
    private PDO $pdo,
  )
  {
  }

  public function create(PatreonOAuthState $state): void
  {
    $statement = $this->pdo->prepare('
        INSERT INTO patreon_oauth_states (
            state_hash, user_id, browser_hash, created_at, expires_at
        )
        VALUES (
            :state_hash, :user_id, :browser_hash, UTC_TIMESTAMP(3),
            TIMESTAMPADD(SECOND, :lifetime, UTC_TIMESTAMP(3))
        )
    ');

    $statement->execute([
      'state_hash' => $state->stateHash,
      'user_id' => $state->userId,
      'browser_hash' => $state->browserHash,
      'lifetime' => PatreonOAuthState::LIFETIME_SECONDS,
    ]);
  }

  /**
   * Must run inside a transaction. The conditional UPDATE allows only one
   * callback to claim an unexpired state with the correct browser token.
   */
  public function claim(string $stateHash, string $browserHash): ?int
  {
    $statement = $this->pdo->prepare('
        UPDATE patreon_oauth_states
        SET claimed_at = UTC_TIMESTAMP(3)
        WHERE state_hash = :state_hash AND browser_hash = :browser_hash
          AND claimed_at IS NULL AND expires_at > UTC_TIMESTAMP(3)
    ');
    $statement->execute([
      'state_hash' => $stateHash,
      'browser_hash' => $browserHash,
    ]);

    if ($statement->rowCount() !== 1) return null;

    $statement = $this->pdo->prepare('
        SELECT user_id FROM patreon_oauth_states WHERE state_hash = :state_hash
    ');
    $statement->execute(['state_hash' => $stateHash]);

    $userId = $statement->fetchColumn();
    return $userId === false ? null : (int)$userId;
  }

  /**
   * Must run in the same transaction as the connection insert. If a
   * disconnect or another connect has removed the claim, linking must fail.
   */
  public function consumeClaim(string $stateHash, int $userId): bool
  {
    $statement = $this->pdo->prepare('
        DELETE FROM patreon_oauth_states
        WHERE state_hash = :state_hash AND user_id = :user_id
          AND claimed_at IS NOT NULL AND expires_at > UTC_TIMESTAMP(3)
    ');
    $statement->execute(['state_hash' => $stateHash, 'user_id' => $userId]);

    return $statement->rowCount() === 1;
  }

  public function deleteByUserId(int $userId): void
  {
    $statement = $this->pdo->prepare('
        DELETE FROM patreon_oauth_states WHERE user_id = :user_id
    ');
    $statement->execute(['user_id' => $userId]);
  }

  public function deleteByHash(string $stateHash): void
  {
    $statement = $this->pdo->prepare('
        DELETE FROM patreon_oauth_states WHERE state_hash = :state_hash
    ');
    $statement->execute(['state_hash' => $stateHash]);
  }

  public function deleteExpired(): void
  {
    $this->pdo->exec('
        DELETE FROM patreon_oauth_states
        WHERE expires_at <= UTC_TIMESTAMP(3)
        ORDER BY expires_at LIMIT 100
    ');
  }
}
