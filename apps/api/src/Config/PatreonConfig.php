<?php

declare(strict_types=1);

namespace Glodvaka\Api\Config;

final readonly class PatreonConfig
{
  public function __construct(
    public string $clientId,
    public string $clientSecret,
    public string $redirectUri,
  )
  {
  }

  public static function fromEnvironment(): self
  {
    return new self(
      clientId: $_ENV['PATREON_CLIENT_ID'],
      clientSecret: $_ENV['PATREON_CLIENT_SECRET'],
      redirectUri: $_ENV['PATREON_REDIRECT_URI']
    );
  }
}