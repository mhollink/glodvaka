<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

final readonly class PatreonAuthorization
{
  public function __construct(
    public string $authorizationUrl,
    public string $browserToken,
  )
  {
  }
}
