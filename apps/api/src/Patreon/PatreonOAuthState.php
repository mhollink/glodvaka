<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

final readonly class PatreonOAuthState
{
  public const int LIFETIME_SECONDS = 600;

  public function __construct(
    public string $stateHash,
    public int $userId,
    public string $browserHash,
  )
  {
  }
}
