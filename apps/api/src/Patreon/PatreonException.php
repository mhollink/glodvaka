<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

use RuntimeException;

final class PatreonException extends RuntimeException
{
  public function __construct(
    public readonly string $error,
    public readonly int $status,
  )
  {
    // Never include provider response bodies, codes, tokens or secrets.
    parent::__construct($error);
  }
}
