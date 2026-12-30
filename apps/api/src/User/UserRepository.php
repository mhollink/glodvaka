<?php

declare(strict_types=1);

namespace Glodvaka\Api\User;

use PDO;

final readonly class UserRepository
{
  public function __construct(
    private PDO $pdo,
  )
  {
  }

  public function create(): User
  {
    $this->pdo->exec('
            INSERT INTO users (last_seen_at)
            VALUES (UTC_TIMESTAMP(3))
        ');

    return new User((int)$this->pdo->lastInsertId());
  }

  public function findById(int $id, bool $forUpdate = false): ?User
  {
    $statement = $this->pdo->prepare('
            SELECT id FROM users WHERE id = :id
        ' . ($forUpdate ? ' FOR UPDATE' : ''));

    $statement->execute(['id' => $id]);
    $row = $statement->fetch(PDO::FETCH_ASSOC);

    return $row === false
      ? null
      : new User((int)$row['id']);
  }
}