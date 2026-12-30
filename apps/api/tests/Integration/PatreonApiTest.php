<?php

declare(strict_types=1);

namespace Glodvaka\Api\Tests\Integration;

use Glodvaka\Api\Application;
use Glodvaka\Api\Auth\InvalidTokenException;
use Glodvaka\Api\Auth\TokenVerifier;
use Glodvaka\Api\Config\ApplicationConfig;
use Glodvaka\Api\Config\PatreonConfig;
use GuzzleHttp\Client;
use GuzzleHttp\ClientInterface;
use GuzzleHttp\Handler\MockHandler;
use GuzzleHttp\HandlerStack;
use GuzzleHttp\Middleware;
use GuzzleHttp\Psr7\Response;
use PDO;
use PDOException;
use PHPUnit\Framework\TestCase;
use Psr\Http\Message\ResponseInterface;
use Slim\App;
use Slim\Psr7\Factory\ServerRequestFactory;

final class PatreonApiTest extends TestCase
{
  private const string PROVIDER = 'firebase:glodvaka-test';
  private const string ORIGIN = 'https://play.glodvaka.com';
  private const string RETURN_URI = 'https://play.glodvaka.com/';
  private const string REDIRECT_URI = 'https://api.glodvaka.com/v1/patreon/callback';
  private const string COOKIE = '__Host-glodvaka-patreon';

  private PDO $pdo;
  private App $app;
  private string $aliceUid;
  private string $bobUid;
  private MockHandler $mock;
  private array $history = [];
  private string $patreonId;

  protected function setUp(): void
  {
    $dsn = getenv('GLODVAKA_TEST_DB_DSN');
    if ($dsn === false || !str_starts_with($dsn, 'mysql:') ||
      !preg_match('/(?:^mysql:|;)dbname=[a-zA-Z0-9_]+_test(?:;|$)/', $dsn)) {
      self::fail('Set GLODVAKA_TEST_DB_DSN to an explicitly dedicated *_test MariaDB database.');
    }

    $this->pdo = new PDO(
      $dsn,
      getenv('GLODVAKA_TEST_DB_USER') ?: '',
      getenv('GLODVAKA_TEST_DB_PASSWORD') ?: '',
      [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
      ],
    );

    $suffix = bin2hex(random_bytes(12));
    $this->aliceUid = 'patreon-alice-' . $suffix;
    $this->bobUid = 'patreon-bob-' . $suffix;
    $this->patreonId = 'test-' . $suffix;

    $verifier = new class($this->aliceUid, $this->bobUid) implements TokenVerifier {
      public function __construct(
        private readonly string $aliceUid,
        private readonly string $bobUid,
      ) {
      }

      public function verify(string $idToken): string
      {
        return match ($idToken) {
          'alice-token' => $this->aliceUid,
          'bob-token' => $this->bobUid,
          default => throw new InvalidTokenException('Invalid test token'),
        };
      }
    };

    $this->mock = new MockHandler();
    $handler = HandlerStack::create($this->mock);
    $this->history = [];
    $handler->push(Middleware::history($this->history));

    $this->app = Application::create([
      ApplicationConfig::class => new ApplicationConfig(
        environment: 'test',
        debug: false,
        firebaseProjectId: 'glodvaka-test',
        allowedOrigins: [self::ORIGIN],
      ),
      PatreonConfig::class => new PatreonConfig(
        clientId: 'test-client-id',
        clientSecret: 'test-client-secret',
        redirectUri: self::REDIRECT_URI,
        returnUri: self::RETURN_URI,
      ),
      ClientInterface::class => new Client(['handler' => $handler]),
      TokenVerifier::class => $verifier,
      PDO::class => $this->pdo,
    ]);
  }

  protected function tearDown(): void
  {
    if (!isset($this->pdo, $this->aliceUid, $this->bobUid)) return;

    $find = $this->pdo->prepare(
      'SELECT user_id FROM user_identities WHERE provider = ? AND provider_uid IN (?, ?)',
    );
    $find->execute([self::PROVIDER, $this->aliceUid, $this->bobUid]);
    $delete = $this->pdo->prepare('DELETE FROM users WHERE id = ?');
    foreach ($find->fetchAll(PDO::FETCH_COLUMN) as $id) {
      $delete->execute([$id]);
    }
  }

  public function testProtectedPatreonRoutesRequireAuthentication(): void
  {
    foreach ([
      ['GET', '/v1/patreon'],
      ['POST', '/v1/patreon/connect'],
      ['DELETE', '/v1/patreon'],
    ] as [$method, $uri]) {
      $this->assertError($this->request($method, $uri), 401, 'unauthorized');
      $this->assertError($this->request($method, $uri, 'invalid-token'), 401, 'invalid_token');

    }
  }

  public function testCallbackDoesNotRequireFirebaseAuthentication(): void
  {
    $response = $this->request('GET', '/v1/patreon/callback?code=example&state=example');
    $this->assertRedirect($response, 'invalid_state');
    self::assertFalse($response->hasHeader('Set-Cookie'));
    self::assertCount(0, $this->history);
  }

  public function testConnectionTableEnforcesOneToOneAndCascadesUserDeletion(): void
  {
    $this->assertConnected('alice-token', false);
    $this->assertConnected('bob-token', false);

    $find = $this->pdo->prepare(
      'SELECT user_id FROM user_identities WHERE provider = ? AND provider_uid = ?',
    );
    $find->execute([self::PROVIDER, $this->aliceUid]);
    $aliceId = (int) $find->fetchColumn();
    $find->execute([self::PROVIDER, $this->bobUid]);
    $bobId = (int) $find->fetchColumn();
    self::assertGreaterThan(0, $aliceId);
    self::assertGreaterThan(0, $bobId);
    self::assertNotSame($aliceId, $bobId);

    $patreonId = 'test-' . bin2hex(random_bytes(12));
    $insert = $this->pdo->prepare(
      'INSERT INTO patreon_connections (user_id, patreon_user_id) VALUES (?, ?)',
    );
    $insert->execute([$aliceId, $patreonId]);

    foreach ([
      [$aliceId, $patreonId . '-other'],
      [$bobId, $patreonId],
    ] as $duplicate) {
      try {
        $insert->execute($duplicate);
        self::fail('Expected duplicate connection to be rejected.');
      } catch (PDOException $exception) {
        self::assertSame(1062, $exception->errorInfo[1] ?? null);
      }
    }

    $delete = $this->pdo->prepare('DELETE FROM users WHERE id = ?');
    $delete->execute([$aliceId]);

    $count = $this->pdo->prepare('SELECT COUNT(*) FROM patreon_connections WHERE user_id = ?');
    $count->execute([$aliceId]);
    self::assertSame(0, (int) $count->fetchColumn());

    // Once the original user has been removed, the identity can be linked again.
    $insert->execute([$bobId, $patreonId]);
    $count->execute([$bobId]);
    self::assertSame(1, (int) $count->fetchColumn());
  }

  public function testAuthorizationRoundTripAndDisconnect(): void
  {
    $this->assertConnected('alice-token', false);
    [$state, $browserToken] = $this->start('alice-token');

    $statement = $this->pdo->prepare(
      'SELECT state_hash, browser_hash FROM patreon_oauth_states WHERE state_hash = ?',
    );
    $statement->execute([hash('sha256', $state)]);
    self::assertSame([
      'state_hash' => hash('sha256', $state),
      'browser_hash' => hash('sha256', $browserToken),
    ], $statement->fetch(PDO::FETCH_ASSOC));

    // Neither an absent cookie nor a different browser may claim this state.
    $this->assertRedirect($this->requestCallback($state, null), 'invalid_state');
    $this->assertRedirect($this->requestCallback($state, str_repeat('b', 64)), 'invalid_state');
    self::assertCount(0, $this->history);

    $this->queueIdentity($this->patreonId);
    $response = $this->requestCallback($state, $browserToken);
    $this->assertRedirect($response, 'connected');
    self::assertStringContainsString('Max-Age=0', $response->getHeaderLine('Set-Cookie'));
    $this->assertConnected('alice-token', true);
    $this->assertConnected('bob-token', false);
    self::assertCount(2, $this->history);

    $tokenRequest = $this->history[0]['request'];
    self::assertSame('POST', $tokenRequest->getMethod());
    self::assertSame('https://www.patreon.com/api/oauth2/token', (string)$tokenRequest->getUri());
    parse_str((string)$tokenRequest->getBody(), $form);
    self::assertSame([
      'grant_type' => 'authorization_code',
      'code' => 'example-code',
      'client_id' => 'test-client-id',
      'client_secret' => 'test-client-secret',
      'redirect_uri' => self::REDIRECT_URI,
    ], $form);

    $identityRequest = $this->history[1]['request'];
    self::assertSame('https://www.patreon.com/api/oauth2/v2/identity', (string)$identityRequest->getUri());
    self::assertSame('Bearer test-access-token', $identityRequest->getHeaderLine('Authorization'));

    $this->assertRedirect($this->requestCallback($state, $browserToken), 'invalid_state');
    self::assertCount(2, $this->history);
    $this->assertError(
      $this->request('POST', '/v1/patreon/connect', 'alice-token'), 409, 'patreon_already_connected',
    );

    self::assertSame(204, $this->request('DELETE', '/v1/patreon', 'alice-token')->getStatusCode());
    self::assertSame(204, $this->request('DELETE', '/v1/patreon', 'alice-token')->getStatusCode());
    $this->assertConnected('alice-token', false);
  }

  public function testCancellationExpirationAndReplacementDoNotLinkAccounts(): void
  {
    [$state, $browserToken] = $this->start('alice-token');
    $this->assertRedirect($this->requestCallback($state, $browserToken, 'error=access_denied'), 'cancelled');
    $this->assertRedirect($this->requestCallback($state, $browserToken), 'invalid_state');

    [$state, $browserToken] = $this->start('alice-token');
    $expire = $this->pdo->prepare(
      'UPDATE patreon_oauth_states SET expires_at = UTC_TIMESTAMP(3) WHERE state_hash = ?',
    );
    $expire->execute([hash('sha256', $state)]);
    $this->assertRedirect($this->requestCallback($state, $browserToken), 'invalid_state');

    [$oldState, $oldBrowserToken] = $this->start('alice-token');
    [$state, $browserToken] = $this->start('alice-token');
    $this->assertRedirect($this->requestCallback($oldState, $oldBrowserToken), 'invalid_state');

    self::assertSame(204, $this->request('DELETE', '/v1/patreon', 'alice-token')->getStatusCode());
    $this->assertRedirect($this->requestCallback($state, $browserToken), 'invalid_state');
    $this->assertConnected('alice-token', false);
    self::assertCount(0, $this->history);
  }

  public function testSamePatreonIdentityCannotBeLinkedToAnotherUser(): void
  {
    [$state, $browserToken] = $this->start('alice-token');
    $this->queueIdentity($this->patreonId);
    $this->assertRedirect($this->requestCallback($state, $browserToken), 'connected');

    [$state, $browserToken] = $this->start('bob-token');
    $this->queueIdentity($this->patreonId);
    $this->assertRedirect($this->requestCallback($state, $browserToken), 'already_connected');

    $this->assertConnected('alice-token', true);
    $this->assertConnected('bob-token', false);
  }

  public function testProviderErrorConsumesStateWithoutLeakingProviderResponse(): void
  {
    [$state, $browserToken] = $this->start('alice-token');
    $this->mock->append(new Response(400, [], '{"error_description":"provider-private-value"}'));

    $response = $this->requestCallback($state, $browserToken);
    $this->assertRedirect($response, 'provider_error');
    self::assertStringNotContainsString('provider-private-value', (string)$response->getBody());
    $this->assertConnected('alice-token', false);
    $this->assertRedirect($this->requestCallback($state, $browserToken), 'invalid_state');
    self::assertCount(1, $this->history);
  }

  public function testDisconnectDuringProviderRequestPreventsLateLink(): void
  {
    [$state, $browserToken] = $this->start('alice-token');

    $this->mock->append(
      function (): Response {
        self::assertFalse($this->pdo->inTransaction());
        self::assertSame(204, $this->request('DELETE', '/v1/patreon', 'alice-token')->getStatusCode());

        return new Response(200, [], '{"access_token":"test-access-token"}');
      },
      new Response(200, [], json_encode([
        'data' => ['type' => 'user', 'id' => $this->patreonId],
      ], JSON_THROW_ON_ERROR)),
    );

    $this->assertRedirect($this->requestCallback($state, $browserToken), 'invalid_state');
    $this->assertConnected('alice-token', false);
  }

  /** @return array{string, string} */
  private function start(string $token): array
  {
    $response = $this->request('POST', '/v1/patreon/connect', $token);
    self::assertSame(200, $response->getStatusCode(), (string)$response->getBody());
    self::assertSame('no-store', $response->getHeaderLine('Cache-Control'));
    self::assertSame('true', $response->getHeaderLine('Access-Control-Allow-Credentials'));

    $payload = json_decode((string)$response->getBody(), true, 512, JSON_THROW_ON_ERROR);
    self::assertSame(['authorizationUrl'], array_keys($payload));
    self::assertStringStartsWith('https://www.patreon.com/oauth2/authorize?', $payload['authorizationUrl']);
    parse_str((string)parse_url($payload['authorizationUrl'], PHP_URL_QUERY), $query);
    self::assertSame('code', $query['response_type']);
    self::assertSame('test-client-id', $query['client_id']);
    self::assertSame('identity', $query['scope']);
    self::assertSame(self::REDIRECT_URI, $query['redirect_uri']);
    self::assertArrayNotHasKey('client_secret', $query);
    self::assertMatchesRegularExpression('/^[a-f0-9]{64}$/', $query['state']);

    $cookie = $response->getHeaderLine('Set-Cookie');
    self::assertSame(1, preg_match('/^' . self::COOKIE . '=([a-f0-9]{64});/', $cookie, $matches));
    self::assertStringContainsString('Max-Age=600', $cookie);
    self::assertStringContainsString('Path=/', $cookie);
    self::assertStringContainsString('Secure; HttpOnly; SameSite=Lax', $cookie);
    self::assertStringNotContainsString($matches[1], (string)$response->getBody());

    return [$query['state'], $matches[1]];
  }

  private function requestCallback(
    string $state,
    ?string $browserToken,
    string $query = 'code=example-code',
  ): ResponseInterface
  {
    return $this->request(
      'GET', '/v1/patreon/callback?state=' . $state . '&' . $query,
      browserToken: $browserToken,
    );
  }

  private function queueIdentity(string $patreonId): void
  {
    $this->mock->append(
      new Response(200, [], '{"access_token":"test-access-token","refresh_token":"unused"}'),
      new Response(200, [], json_encode([
        'data' => ['type' => 'user', 'id' => $patreonId],
      ], JSON_THROW_ON_ERROR)),
    );
  }

  private function assertConnected(string $token, bool $connected): void
  {
    $response = $this->request('GET', '/v1/patreon', $token);
    self::assertSame(200, $response->getStatusCode(), (string)$response->getBody());
    self::assertSame(['connected' => $connected], json_decode(
      (string)$response->getBody(), true, 512, JSON_THROW_ON_ERROR,
    ));
    self::assertSame('no-store', $response->getHeaderLine('Cache-Control'));
  }

  private function assertRedirect(ResponseInterface $response, string $status): void
  {
    self::assertSame(303, $response->getStatusCode(), (string)$response->getBody());
    self::assertSame(self::RETURN_URI . '?patreon=' . $status, $response->getHeaderLine('Location'));
    self::assertSame('no-store', $response->getHeaderLine('Cache-Control'));
    self::assertSame('no-referrer', $response->getHeaderLine('Referrer-Policy'));
  }

  private function request(
    string $method,
    string $uri,
    ?string $token = null,
    ?string $browserToken = null,
  ): ResponseInterface
  {
    $request = (new ServerRequestFactory())->createServerRequest($method, $uri)
      ->withHeader('Origin', self::ORIGIN);
    parse_str($request->getUri()->getQuery(), $query);
    $request = $request->withQueryParams($query);

    if ($token !== null) {
      $request = $request->withHeader('Authorization', 'Bearer ' . $token);
    }

    if ($browserToken !== null) {
      $request = $request->withCookieParams([self::COOKIE => $browserToken]);
    }

    return $this->app->handle($request);
  }

  private function assertError(ResponseInterface $response, int $status, string $error): void
  {
    $body = (string) $response->getBody();
    self::assertSame($status, $response->getStatusCode(), $body);
    self::assertSame(['error' => $error], json_decode($body, true, 512, JSON_THROW_ON_ERROR));
  }
}
