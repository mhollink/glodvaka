<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

use Glodvaka\Api\Config\PatreonConfig;
use GuzzleHttp\ClientInterface;
use Throwable;

final readonly class PatreonClient
{
  private const string BASE_URL = 'https://www.patreon.com';

  public function __construct(
    private PatreonConfig $config,
    private ClientInterface $http,
  )
  {
  }

  public function createAuthorizationUrl(string $state): string
  {
    return self::BASE_URL . '/oauth2/authorize?' . http_build_query([
      'response_type' => 'code',
      'client_id' => $this->config->clientId,
      'redirect_uri' => $this->config->redirectUri,
      'scope' => 'identity',
      'state' => $state,
    ], '', '&', PHP_QUERY_RFC3986);
  }

  public function exchangeAuthorizationCode(string $code): string
  {
    $payload = $this->requestJson('POST', '/api/oauth2/token', [
      'form_params' => [
        'grant_type' => 'authorization_code',
        'code' => $code,
        'client_id' => $this->config->clientId,
        'client_secret' => $this->config->clientSecret,
        'redirect_uri' => $this->config->redirectUri,
      ],
      'headers' => ['Accept' => 'application/json'],
    ]);

    $token = $payload['access_token'] ?? null;
    if (!is_string($token) || $token === '' || preg_match('/[\x00-\x20\x7f]/', $token)) {
      throw new PatreonException('patreon_provider_error', 502);
    }

    return $token;
  }

  public function retrieveIdentity(string $accessToken): PatreonIdentity
  {
    $payload = $this->requestJson('GET', '/api/oauth2/v2/identity', [
      'headers' => [
        'Accept' => 'application/json',
        'Authorization' => 'Bearer ' . $accessToken,
      ],
    ]);

    $data = $payload['data'] ?? null;
    $id = is_array($data) ? ($data['id'] ?? null) : null;

    if (!is_array($data) || ($data['type'] ?? null) !== 'user' ||
      !is_string($id) || trim($id) === '' || strlen($id) > 255) {
      throw new PatreonException('patreon_provider_error', 502);
    }

    return new PatreonIdentity($id);
  }

  /**
   * @param array<string, mixed> $options
   * @return array<array-key, mixed>
   */
  private function requestJson(string $method, string $path, array $options): array
  {
    try {
      $response = $this->http->request($method, self::BASE_URL . $path, $options + [
        'timeout' => 10,
        'connect_timeout' => 5,
        'allow_redirects' => false,
        'http_errors' => false,
        'verify' => true,
      ]);

      if ($response->getStatusCode() < 200 || $response->getStatusCode() >= 300) {
        throw new PatreonException('patreon_provider_error', 502);
      }

      $payload = json_decode((string)$response->getBody(), true, 512, JSON_THROW_ON_ERROR);
      if (!is_array($payload)) {
        throw new PatreonException('patreon_provider_error', 502);
      }

      return $payload;
    } catch (Throwable) {
      // Do not retain these exceptions: they may contain the authenticated request.
      throw new PatreonException('patreon_provider_error', 502);
    }
  }
}
