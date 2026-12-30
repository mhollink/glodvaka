<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

use DateTimeImmutable;
use DateTimeZone;
use PDO;

final readonly class PatreonConnectionRepository
{
  public function __construct(
    private PDO $pdo,
  )
  {
  }

  public function findByUserId(int $userId): ?PatreonConnection
  {
    $statement = $this->pdo->prepare('
        SELECT user_id, patreon_user_id, connected_at
        FROM patreon_connections
        WHERE user_id = :user_id
    ');

    $statement->execute([
      'user_id' => $userId,
    ]);

    $row = $statement->fetch(PDO::FETCH_ASSOC);

    return $row === false
      ? null
      : $this->map($row);
  }

  public function findByPatreonUserId(string $patreonUserId): ?PatreonConnection
  {
    $statement = $this->pdo->prepare('
        SELECT user_id, patreon_user_id, connected_at
        FROM patreon_connections
        WHERE patreon_user_id = :patreon_user_id
    ');

    $statement->execute([
      'patreon_user_id' => $patreonUserId,
    ]);

    $row = $statement->fetch(PDO::FETCH_ASSOC);

    return $row === false
      ? null
      : $this->map($row);
  }

  public function create(PatreonConnection $connection): void
  {
    $statement = $this->pdo->prepare('
        INSERT INTO patreon_connections (
            user_id,
            patreon_user_id,
            connected_at
        )
        VALUES (
            :user_id,
            :patreon_user_id,
            :connected_at
        )
    ');

    $statement->execute([
      'user_id' => $connection->userId,
      'patreon_user_id' => $connection->patreonUserId,
      'connected_at' => $connection->connectedAt
        ->setTimezone(new DateTimeZone('UTC'))
        ->format('Y-m-d H:i:s.v'),
    ]);
  }

  public function deleteByUserId(int $userId): void
  {
    $statement = $this->pdo->prepare('
        DELETE FROM patreon_connections
        WHERE user_id = :user_id
    ');

    $statement->execute([
      'user_id' => $userId,
    ]);
  }

  /**
   * @param array<string, mixed> $row
   */
  private function map(array $row): PatreonConnection
  {
    return new PatreonConnection(
      userId: (int)$row['user_id'],
      patreonUserId: (string)$row['patreon_user_id'],
      connectedAt: new DateTimeImmutable(
        (string)$row['connected_at'],
        new DateTimeZone('UTC'),
      ),
    );
  }
}