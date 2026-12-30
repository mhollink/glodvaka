<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

final readonly class PatreonIdentity
{
  public function __construct(
    public string $userId,
  )
  {
  }
}
