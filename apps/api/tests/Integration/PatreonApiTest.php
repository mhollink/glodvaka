<?php

declare(strict_types=1);

namespace Glodvaka\Api\Tests\Integration;

use Glodvaka\Api\Application;
use Glodvaka\Api\Auth\InvalidTokenException;
use Glodvaka\Api\Auth\TokenVerifier;
use Glodvaka\Api\Config\ApplicationConfig;
use PDO;
use PDOException;
use PHPUnit\Framework\TestCase;
use Psr\Http\Message\ResponseInterface;
use Slim\App;
use Slim\Psr7\Factory\ServerRequestFactory;

final class PatreonApiTest extends TestCase
{
  private const string PROVIDER = 'firebase:glodvaka-test';

  private PDO $pdo;
  private App $app;
  private string $aliceUid;
  private string $bobUid;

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

    $this->app = Application::create([
      ApplicationConfig::class => new ApplicationConfig(
        environment: 'test',
        debug: false,
        firebaseProjectId: 'glodvaka-test',
        allowedOrigins: [],
      ),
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

      $response = $this->request($method, $uri, 'alice-token');
      $this->assertError($response, 501, 'not_implemented');
      self::assertSame('no-store', $response->getHeaderLine('Cache-Control'));
    }
  }

  public function testCallbackDoesNotRequireFirebaseAuthentication(): void
  {
    $response = $this->request('GET', '/v1/patreon/callback?code=example&state=example');
    $this->assertError($response, 501, 'not_implemented');
    self::assertSame('no-store', $response->getHeaderLine('Cache-Control'));
    self::assertSame('', $response->getHeaderLine('Location'));
  }

  public function testConnectionTableEnforcesOneToOneAndCascadesUserDeletion(): void
  {
    $this->assertError($this->request('GET', '/v1/patreon', 'alice-token'), 501, 'not_implemented');
    $this->assertError($this->request('GET', '/v1/patreon', 'bob-token'), 501, 'not_implemented');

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

  private function request(string $method, string $uri, ?string $token = null): ResponseInterface
  {
    $request = (new ServerRequestFactory())->createServerRequest($method, $uri);
    parse_str($request->getUri()->getQuery(), $query);
    $request = $request->withQueryParams($query);

    if ($token !== null) {
      $request = $request->withHeader('Authorization', 'Bearer ' . $token);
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
