<?php

declare(strict_types=1);

namespace Glodvaka\Api\Config;

use Glodvaka\Api\Patreon\PatreonException;

final readonly class PatreonConfig
{
  public function __construct(
    public string $clientId,
    public string $clientSecret,
    public string $redirectUri,
    public string $returnUri,
  )
  {
  }

  public static function fromEnvironment(): self
  {
    return new self(
      clientId: $_ENV['PATREON_CLIENT_ID'] ?? '',
      clientSecret: $_ENV['PATREON_CLIENT_SECRET'] ?? '',
      redirectUri: $_ENV['PATREON_REDIRECT_URI'] ?? '',
      returnUri: $_ENV['PATREON_RETURN_URI'] ?? '',
    );
  }

  // Check only when starting or completing OAuth; status/disconnect still work.
  public function assertConfigured(): void
  {
    if (trim($this->clientId) === '' || trim($this->clientSecret) === '' ||
      !$this->isHttpsUrl($this->redirectUri) || !$this->isHttpsUrl($this->returnUri)) {
      throw new PatreonException('patreon_not_configured', 503);
    }
  }

  private function isHttpsUrl(string $uri): bool
  {
    if (filter_var($uri, FILTER_VALIDATE_URL) === false) return false;
    $parts = parse_url($uri);

    return is_array($parts) && ($parts['scheme'] ?? null) === 'https' &&
      isset($parts['host']) &&
      !isset($parts['user']) && !isset($parts['pass']) &&
      !isset($parts['query']) && !isset($parts['fragment']);
  }
}
