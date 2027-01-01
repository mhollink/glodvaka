<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

use Glodvaka\Api\Config\PatreonConfig;
use GuzzleHttp\ClientInterface;
use stdClass;
use Throwable;

final readonly class PatreonCampaignClient
{
  private const string BASE_URL = 'https://www.patreon.com';

  public function __construct(
    private PatreonConfig $config,
    private ClientInterface $http,
  )
  {
  }

  /** @return list<PatreonMembership> */
  public function retrieveMembers(string $campaignId, string $accessToken): array
  {
    $members = [];
    $memberIds = [];
    $userIds = [];
    $seenCursors = [];
    $cursor = null;

    do {
      $query = [
        'include' => 'user,currently_entitled_tiers',
        'fields[member]' => 'patron_status',
        'page[count]' => 500,
      ];
      if ($cursor !== null) $query['page[cursor]'] = $cursor;

      $payload = $this->requestJson('GET', '/api/oauth2/v2/campaigns/' . rawurlencode($campaignId) . '/members', [
        'headers' => ['Accept' => 'application/json', 'Authorization' => 'Bearer ' . $accessToken],
        'query' => $query,
      ]);

      $data = $payload->data ?? null;
      $pagination = $payload->meta->pagination ?? null;
      if (!is_array($data) || !$pagination instanceof stdClass ||
        !is_int($pagination->total ?? null) || $pagination->total < 0) {
        throw new PatreonException('patreon_provider_error', 502);
      }

      foreach ($data as $resource) {
        $member = PatreonMembership::fromResource($resource);
        if (isset($memberIds[$member->patreonMemberId]) || isset($userIds[$member->patreonUserId])) {
          throw new PatreonException('patreon_provider_error', 502);
        }
        $memberIds[$member->patreonMemberId] = true;
        $userIds[$member->patreonUserId] = true;
        $members[] = $member;
      }

      $cursors = $pagination->cursors ?? null;
      if ($cursors !== null && !$cursors instanceof stdClass) {
        throw new PatreonException('patreon_provider_error', 502);
      }
      $next = $cursors->next ?? null;
      if ($next !== null && (!is_string($next) || $next === '' || $data === [] || isset($seenCursors[$next]))) {
        throw new PatreonException('patreon_provider_error', 502);
      }
      if ($next !== null) {
        $seenCursors[$next] = true;
      } elseif (($payload->links->next ?? null) !== null || count($members) !== $pagination->total) {
        // Never publish a partial snapshot as authoritative.
        throw new PatreonException('patreon_provider_error', 502);
      }
      $cursor = $next;
    } while ($cursor !== null);

    return $members;
  }

  public function refreshCreatorTokens(PatreonCreatorTokens $tokens): PatreonCreatorTokens
  {
    if (trim($this->config->clientId) === '' || trim($this->config->clientSecret) === '') {
      throw new PatreonException('patreon_membership_not_configured', 503);
    }

    return PatreonCreatorTokens::fromPayload($this->requestJson('POST', '/api/oauth2/token', [
      'headers' => ['Accept' => 'application/json'],
      'form_params' => [
        'grant_type' => 'refresh_token',
        'refresh_token' => $tokens->refreshToken,
        'client_id' => $this->config->clientId,
        'client_secret' => $this->config->clientSecret,
      ],
    ]));
  }

  /** @param array<string, mixed> $options */
  private function requestJson(string $method, string $path, array $options): stdClass
  {
    try {
      $response = $this->http->request($method, self::BASE_URL . $path, $options + [
        'timeout' => 10,
        'connect_timeout' => 5,
        'allow_redirects' => false,
        'http_errors' => false,
        'verify' => true,
      ]);

      $status = $response->getStatusCode();
      if ($status === 401 && $method === 'GET') {
        throw new PatreonException('patreon_creator_unauthorized', 503);
      }
      if ($status < 200 || $status >= 300) {
        throw new PatreonException('patreon_provider_error', 502);
      }

      $payload = json_decode((string)$response->getBody(), false, 512, JSON_THROW_ON_ERROR);
      if (!$payload instanceof stdClass) {
        throw new PatreonException('patreon_provider_error', 502);
      }

      return $payload;
    } catch (PatreonException $exception) {
      throw $exception;
    } catch (Throwable) {
      // Transport failures may contain Authorization headers or refresh tokens.
      throw new PatreonException('patreon_provider_error', 502);
    }
  }
}
