<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

use DateTimeImmutable;

final readonly class PatreonConnection
{
  public function __construct(
    public int $userId,
    public string $patreonUserId,
    public DateTimeImmutable $connectedAt,
  )
  {
  }
}