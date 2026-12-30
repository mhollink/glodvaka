<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

final readonly class PatreonCallbackResult
{
  public function __construct(
    public string $redirectUrl,
    public bool $clearCookie,
  )
  {
  }
}
