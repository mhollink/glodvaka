<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

final readonly class PatreonCreatorTokens
{
  public function __construct(
    public string $accessToken,
    public string $refreshToken,
  )
  {
  }

  public static function fromPayload(mixed $payload): self
  {
    if (!$payload instanceof \stdClass ||
      !self::validToken($payload->access_token ?? null) ||
      !self::validToken($payload->refresh_token ?? null)) {
      throw new PatreonException('patreon_creator_token_invalid', 503);
    }

    return new self($payload->access_token, $payload->refresh_token);
  }

  /** @phpstan-assert-if-true string $token */
  private static function validToken(mixed $token): bool
  {
    return is_string($token) && $token !== '' && strlen($token) <= 8192 &&
      !preg_match('/[\x00-\x20\x7f]/', $token);
  }
}
