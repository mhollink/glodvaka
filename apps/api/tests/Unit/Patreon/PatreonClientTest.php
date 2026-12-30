<?php

declare(strict_types=1);

namespace Glodvaka\Api\Tests\Unit\Patreon;

use Glodvaka\Api\Config\PatreonConfig;
use Glodvaka\Api\Patreon\PatreonClient;
use Glodvaka\Api\Patreon\PatreonException;
use GuzzleHttp\Client;
use GuzzleHttp\Handler\MockHandler;
use GuzzleHttp\HandlerStack;
use GuzzleHttp\Psr7\Response;
use PHPUnit\Framework\TestCase;

final class PatreonClientTest extends TestCase
{
  public function testMalformedTokenResponsesAreRejected(): void
  {
    foreach ([
      new Response(200, [], 'invalid-json'),
      new Response(200, [], '{"access_token":42}'),
      new Response(200, [], '{"access_token":""}'),
      new Response(302, ['Location' => 'https://other.example/']),
    ] as $response) {
      $client = $this->client($response);

      try {
        $client->exchangeAuthorizationCode('test-code');
        self::fail('Expected a provider error.');
      } catch (PatreonException $exception) {
        self::assertSame('patreon_provider_error', $exception->error);
        self::assertSame(502, $exception->status);
        self::assertNull($exception->getPrevious());
      }
    }
  }

  public function testMalformedIdentityResponsesAreRejected(): void
  {
    foreach ([
      '{"data":{"type":"member","id":"test-id"}}',
      '{"data":{"type":"user","id":123}}',
      '{"data":{"type":"user","id":""}}',
      '{"data":null}',
    ] as $body) {
      $client = $this->client(new Response(200, [], $body));

      try {
        $client->retrieveIdentity('test-access-token');
        self::fail('Expected a provider error.');
      } catch (PatreonException $exception) {
        self::assertSame('patreon_provider_error', $exception->error);
        self::assertSame(502, $exception->status);
      }
    }
  }

  public function testMissingConfigurationFailsOnlyWhenRequired(): void
  {
    $config = new PatreonConfig('', '', '', '');

    $this->expectException(PatreonException::class);
    $this->expectExceptionMessage('patreon_not_configured');
    $config->assertConfigured();
  }

  private function client(Response $response): PatreonClient
  {
    return new PatreonClient(
      new PatreonConfig(
        clientId: 'test-client-id',
        clientSecret: 'test-client-secret',
        redirectUri: 'https://api.glodvaka.com/v1/patreon/callback',
        returnUri: 'https://play.glodvaka.com/',
      ),
      new Client(['handler' => HandlerStack::create(new MockHandler([$response]))]),
    );
  }
}
