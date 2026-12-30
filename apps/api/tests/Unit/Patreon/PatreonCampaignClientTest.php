<?php

declare(strict_types=1);

namespace Glodvaka\Api\Tests\Unit\Patreon;

use Glodvaka\Api\Config\PatreonConfig;
use Glodvaka\Api\Patreon\PatreonCampaignClient;
use Glodvaka\Api\Patreon\PatreonCreatorTokens;
use Glodvaka\Api\Patreon\PatreonException;
use GuzzleHttp\Client;
use GuzzleHttp\Handler\MockHandler;
use GuzzleHttp\HandlerStack;
use GuzzleHttp\Middleware;
use GuzzleHttp\Psr7\Response;
use PHPUnit\Framework\TestCase;

final class PatreonCampaignClientTest extends TestCase
{
  private array $history = [];

  public function testPaginationAndEligibilityAreBasedOnCurrentTierIds(): void
  {
    $client = $this->client(
      $this->page([$this->member('1', ['100']), $this->member('2', ['200'])], 4, 'next-page'),
      $this->page([$this->member('3', [], null), $this->member('4', ['300'])], 4),
    );

    $members = $client->retrieveMembers('123', 'creator-access');

    self::assertCount(4, $members);
    self::assertSame('member-1', $members[0]->patreonMemberId);
    self::assertSame('1', $members[0]->patreonUserId);
    self::assertTrue($members[0]->hasEligibleTier(['100', '200']));
    self::assertTrue($members[1]->hasEligibleTier(['100', '200']));
    self::assertFalse($members[2]->hasEligibleTier(['100', '200']));
    self::assertFalse($members[3]->hasEligibleTier(['100', '200']));

    $request = $this->history[0]['request'];
    self::assertSame('/api/oauth2/v2/campaigns/123/members', $request->getUri()->getPath());
    self::assertSame('Bearer creator-access', $request->getHeaderLine('Authorization'));
    parse_str($request->getUri()->getQuery(), $query);
    self::assertSame('user,currently_entitled_tiers', $query['include']);
    self::assertSame('patron_status', $query['fields']['member']);

    parse_str($this->history[1]['request']->getUri()->getQuery(), $query);
    self::assertSame('next-page', $query['page']['cursor']);
  }

  public function testEmptyCampaignIsAValidSnapshot(): void
  {
    self::assertSame([], $this->client($this->page([], 0))->retrieveMembers('123', 'token'));
  }

  public function testIncompleteOrMalformedSnapshotsAreRejected(): void
  {
    $missingTiers = $this->member('1', []);
    unset($missingTiers['relationships']['currently_entitled_tiers']);
    foreach ([
      [$this->page([$missingTiers], 1)],
      [$this->page([$this->member('1', ['100'])], 2)],
      [$this->page([], 1)],
      [new Response(200, [], '{"data":[]}')],
      [$this->page([$this->member('1', ['100'])], 2, 'next'), new Response(503)],
      [$this->page([$this->member('1', ['100'])], 2, 'next'), $this->page([$this->member('1', [])], 2)],
      [$this->page([$this->member('1', ['100'])], 2, 'next'), $this->page([$this->member('2', [])], 2, 'next')],
      [new Response(302, ['Location' => 'https://other.example/'])],
    ] as $responses) {
      try {
        $this->client(...$responses)->retrieveMembers('123', 'token');
        self::fail('Expected an invalid snapshot to be rejected');
      } catch (PatreonException $exception) {
        self::assertSame('patreon_provider_error', $exception->error);
        self::assertNull($exception->getPrevious());
      }
    }
  }

  public function testCreatorTokenRotationReturnsBothTokens(): void
  {
    $client = $this->client(new Response(200, [], '{"access_token":"new-access","refresh_token":"new-refresh"}'));
    $tokens = $client->refreshCreatorTokens(new PatreonCreatorTokens('old-access', 'old-refresh'));

    self::assertSame('new-access', $tokens->accessToken);
    self::assertSame('new-refresh', $tokens->refreshToken);

    $request = $this->history[0]['request'];
    self::assertSame('/api/oauth2/token', $request->getUri()->getPath());
    parse_str((string)$request->getBody(), $form);
    self::assertSame('refresh_token', $form['grant_type']);
    self::assertSame('old-refresh', $form['refresh_token']);
    self::assertSame('client-id', $form['client_id']);
  }

  public function testOnlyUnauthorizedMemberRetrievalRequestsTokenRotation(): void
  {
    $this->expectExceptionMessage('patreon_creator_unauthorized');
    $this->client(new Response(401))->retrieveMembers('123', 'token');
  }

  private function client(Response ...$responses): PatreonCampaignClient
  {
    $this->history = [];
    $handler = HandlerStack::create(new MockHandler($responses));
    $handler->push(Middleware::history($this->history));

    return new PatreonCampaignClient(
      new PatreonConfig('client-id', 'client-secret', '', ''),
      new Client(['handler' => $handler]),
    );
  }

  private function member(string $userId, array $tiers, ?string $status = 'active_patron'): array
  {
    return [
      'type' => 'member',
      'id' => 'member-' . $userId,
      'attributes' => ['patron_status' => $status],
      'relationships' => [
        'user' => ['data' => ['type' => 'user', 'id' => $userId]],
        'currently_entitled_tiers' => [
          'data' => array_map(static fn(string $id): array => ['type' => 'tier', 'id' => $id], $tiers),
        ],
      ],
    ];
  }

  private function page(array $data, int $total, ?string $cursor = null): Response
  {
    return new Response(200, [], json_encode([
      'data' => $data,
      'meta' => ['pagination' => ['total' => $total, 'cursors' => ['next' => $cursor]]],
    ], JSON_THROW_ON_ERROR));
  }
}
