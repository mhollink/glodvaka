<?php

declare(strict_types=1);

namespace Glodvaka\Api\Tests\Integration;

use Glodvaka\Api\Application;
use Glodvaka\Api\Auth\InvalidTokenException;
use Glodvaka\Api\Auth\TokenVerifier;
use Glodvaka\Api\Config\ApplicationConfig;
use PDO;
use PHPUnit\Framework\TestCase;
use Psr\Http\Message\ResponseInterface;
use Slim\App;
use Slim\Psr7\Factory\ServerRequestFactory;
use Slim\Psr7\Factory\StreamFactory;

/**
 * Uses the real Slim routes, middleware, services, repositories and Phinx schema.
 * Only Firebase verification is substituted, so no live Firebase project is needed.
 */
final class CloudSaveApiTest extends TestCase
{
  private const string PROVIDER = 'firebase:glodvaka-test';
  private const string ORIGIN = 'https://play.glodvaka.com';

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
    $this->aliceUid = 'alice-' . $suffix;
    $this->bobUid = 'bob-' . $suffix;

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
          default => throw new InvalidTokenException('Invalid or expired test token'),
        };
      }
    };

    $this->app = Application::create([
      ApplicationConfig::class => new ApplicationConfig(
        environment: 'test',
        debug: false,
        firebaseProjectId: 'glodvaka-test',
        allowedOrigins: [self::ORIGIN],
      ),
      TokenVerifier::class => $verifier,
      PDO::class => $this->pdo,
    ]);
  }

  protected function tearDown(): void
  {
    if (!isset($this->pdo, $this->aliceUid, $this->bobUid)) return;

    // Delete only the randomly named identities provisioned by this test.
    // The real foreign keys cascade saves and backups.
    $find = $this->pdo->prepare(
      'SELECT user_id FROM user_identities WHERE provider = ? AND provider_uid IN (?, ?)',
    );
    $find->execute([self::PROVIDER, $this->aliceUid, $this->bobUid]);
    $ids = $find->fetchAll(PDO::FETCH_COLUMN);
    $delete = $this->pdo->prepare('DELETE FROM users WHERE id = ?');
    foreach ($ids as $id) {
      $delete->execute([$id]);
    }
  }

  public function testProtectedEndpointsRejectMissingInvalidAndExpiredTokens(): void
  {
    $cases = [
      ['GET', '/v1/save', null, 'unauthorized'],
      ['PUT', '/v1/save', 'invalid-token', 'invalid_token'],
      ['GET', '/v1/backups', 'expired-token', 'invalid_token'],
      ['POST', '/v1/save/resolve?choice=local', null, 'unauthorized'],
    ];

    foreach ($cases as [$method, $uri, $token, $error]) {
      $response = $this->request($method, $uri, $token);
      self::assertSame(['error' => $error], $this->body($response, 401));
      self::assertSame('Bearer', $response->getHeaderLine('WWW-Authenticate'));
      self::assertSame(self::ORIGIN, $response->getHeaderLine('Access-Control-Allow-Origin'));
    }
  }

  public function testProvisioningAndSaveRoundTripWithRevisionChecks(): void
  {
    self::assertSame(['error' => 'save_not_found'], $this->body(
      $this->request('GET', '/v1/save', 'alice-token'), 404,
    ));

    $initial = $this->createSave('alice-token', 'initial');
    self::assertSame(1, $initial['revision']);
    self::assertSame(1, $initial['schemaVersion']);
    self::assertArrayNotHasKey('save', $initial);

    $response = $this->request('GET', '/v1/save', 'alice-token');
    $retrieved = $this->body($response, 200);
    self::assertSame('no-store', $response->getHeaderLine('Cache-Control'));
    self::assertSame($initial['saveId'], $retrieved['saveId']);
    self::assertSame(self::payload('initial')['save'], $retrieved['save']);

    $updated = $this->body($this->request(
      'PUT', '/v1/save', 'alice-token', self::payload('updated', $initial['saveId'], 1),
    ), 200);
    self::assertSame(2, $updated['revision']);

    // Replayed create and update requests must not overwrite the committed save.
    foreach ([self::payload('duplicate'), self::payload('stale', $initial['saveId'], 1)] as $payload) {
      $conflict = $this->body($this->request('PUT', '/v1/save', 'alice-token', $payload), 409);
      self::assertSame('save_conflict', $conflict['error']);
      self::assertSame($initial['saveId'], $conflict['currentSaveId']);
      self::assertSame(2, $conflict['currentRevision']);
    }

    $current = $this->body($this->request('GET', '/v1/save', 'alice-token'), 200);
    self::assertSame('updated', $current['save']['name']);

    $count = $this->pdo->prepare('SELECT COUNT(*) FROM user_identities WHERE provider = ? AND provider_uid = ?');
    $count->execute([self::PROVIDER, $this->aliceUid]);
    self::assertSame(1, (int) $count->fetchColumn());
  }

  public function testInvalidSaveDoesNotChangeStoredProgression(): void
  {
    $initial = $this->createSave('alice-token', 'original');
    $invalid = self::payload('invalid', $initial['saveId'], 1);
    $invalid['save']['schemaVersion'] = 2;

    self::assertSame(['error' => 'invalid_save'], $this->body(
      $this->request('PUT', '/v1/save', 'alice-token', $invalid), 400,
    ));

    $current = $this->body($this->request('GET', '/v1/save', 'alice-token'), 200);
    self::assertSame(1, $current['revision']);
    self::assertSame('original', $current['save']['name']);
  }

  public function testAccountsCannotReadOrOverwriteEachOthersSavesOrBackups(): void
  {
    $alice = $this->createSave('alice-token', 'alice');
    self::assertSame(['error' => 'save_not_found'], $this->body(
      $this->request('GET', '/v1/save?saveId=' . $alice['saveId'], 'bob-token'), 404,
    ));

    $bob = $this->createSave('bob-token', 'bob');

    $conflict = $this->body($this->request(
      'PUT', '/v1/save', 'bob-token', self::payload('forged', $alice['saveId'], 1),
    ), 409);
    self::assertSame($bob['saveId'], $conflict['currentSaveId']);
    self::assertSame(1, $conflict['currentRevision']);

    $this->body($this->request(
      'POST', '/v1/save/resolve?choice=local', 'bob-token',
      self::payload('forged', $alice['saveId'], 1),
    ), 409);

    $this->body($this->request(
      'POST', '/v1/save/resolve?choice=cloud', 'alice-token',
      self::payload('alice-local', $alice['saveId'], 1),
    ), 200);
    $backups = $this->body($this->request('GET', '/v1/backups', 'alice-token'), 200);
    self::assertCount(1, $backups);
    $backupId = $backups[0]['backupId'];

    self::assertSame([], $this->body($this->request('GET', '/v1/backups', 'bob-token'), 200));
    self::assertSame(['error' => 'backup_not_found'], $this->body(
      $this->request('GET', '/v1/backups/' . $backupId, 'bob-token'), 404,
    ));
    self::assertSame(['error' => 'backup_not_found'], $this->body($this->request(
      'POST', '/v1/backups/' . $backupId . '/restore', 'bob-token',
      self::payload('bob', $bob['saveId'], 1),
    ), 404));

    $bobAfter = $this->body($this->request('GET', '/v1/save', 'bob-token'), 200);
    $aliceAfter = $this->body($this->request('GET', '/v1/save', 'alice-token'), 200);
    self::assertSame('bob', $bobAfter['save']['name']);
    self::assertSame(1, $bobAfter['revision']);
    self::assertSame('alice', $aliceAfter['save']['name']);
    self::assertSame(2, $aliceAfter['revision']);
    self::assertSame([], $this->body($this->request('GET', '/v1/backups', 'bob-token'), 200));
  }

  public function testConflictResolutionAndRestorationKeepDiscardedProgression(): void
  {
    $initial = $this->createSave('alice-token', 'cloud');
    $id = $initial['saveId'];
    $local = self::payload('local', $id, 1);

    $resolved = $this->body($this->request(
      'POST', '/v1/save/resolve?choice=cloud', 'alice-token', $local,
    ), 200);
    self::assertSame(2, $resolved['revision']);
    self::assertSame('cloud', $resolved['save']['name']);

    $backups = $this->body($this->request('GET', '/v1/backups', 'alice-token'), 200);
    self::assertCount(1, $backups);
    self::assertSame('conflict_local', $backups[0]['reason']);
    self::assertArrayNotHasKey('save', $backups[0]);
    $backupId = $backups[0]['backupId'];
    $backup = $this->body($this->request('GET', '/v1/backups/' . $backupId, 'alice-token'), 200);
    self::assertSame('local', $backup['save']['name']);

    // A replayed resolution must not create an additional backup.
    $this->body($this->request('POST', '/v1/save/resolve?choice=local', 'alice-token', $local), 409);
    self::assertCount(1, $this->body($this->request('GET', '/v1/backups', 'alice-token'), 200));

    $restored = $this->body($this->request(
      'POST', '/v1/backups/' . $backupId . '/restore', 'alice-token',
      self::payload('independent', $id, 2),
    ), 200);
    self::assertSame(3, $restored['revision']);
    self::assertSame('local', $restored['save']['name']);
    $backups = $this->body($this->request('GET', '/v1/backups', 'alice-token'), 200);
    self::assertSame(['restore_local', 'restore_cloud', 'conflict_local'], array_column($backups, 'reason'));

    $chosen = $this->body($this->request(
      'POST', '/v1/save/resolve?choice=local', 'alice-token',
      self::payload('new-local', $id, 3),
    ), 200);
    self::assertSame(4, $chosen['revision']);
    self::assertSame('new-local', $chosen['save']['name']);
    $backups = $this->body($this->request('GET', '/v1/backups', 'alice-token'), 200);
    self::assertCount(4, $backups);
    self::assertSame('conflict_cloud', $backups[0]['reason']);

    $older = $this->body($this->request(
      'GET', '/v1/backups?beforeId=' . $backups[0]['backupId'], 'alice-token',
    ), 200);
    self::assertCount(3, $older);
    self::assertSame(array_slice(array_column($backups, 'backupId'), 1), array_column($older, 'backupId'));
  }

  private function createSave(string $token, string $name): array
  {
    return $this->body($this->request('PUT', '/v1/save', $token, self::payload($name)), 201);
  }

  private static function payload(string $name, ?int $saveId = null, ?int $revision = null): array
  {
    return [
      'saveId' => $saveId,
      'baseRevision' => $revision,
      'schemaVersion' => 1,
      'deviceId' => 'test-device',
      'deviceName' => 'Test device',
      'save' => [
        'schemaVersion' => 1,
        'name' => $name,
        'inventory' => ['wood' => 20],
      ],
    ];
  }

  private function request(
    string $method,
    string $uri,
    ?string $token,
    ?array $payload = null,
  ): ResponseInterface {
    $request = (new ServerRequestFactory())->createServerRequest($method, $uri)
      ->withHeader('Origin', self::ORIGIN);
    parse_str($request->getUri()->getQuery(), $query);
    $request = $request->withQueryParams($query);

    if ($token !== null) {
      $request = $request->withHeader('Authorization', 'Bearer ' . $token);
    }

    if ($payload !== null) {
      $request = $request->withHeader('Content-Type', 'application/json')
        ->withBody((new StreamFactory())->createStream(json_encode($payload, JSON_THROW_ON_ERROR)));
    }

    return $this->app->handle($request);
  }

  private function body(ResponseInterface $response, int $status): array
  {
    $body = (string) $response->getBody();
    self::assertSame($status, $response->getStatusCode(), $body);
    $decoded = json_decode($body, true, 512, JSON_THROW_ON_ERROR);
    self::assertIsArray($decoded);
    return $decoded;
  }
}
