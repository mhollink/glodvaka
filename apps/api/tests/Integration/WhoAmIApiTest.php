<?php

declare(strict_types=1);

namespace Glodvaka\Api\Tests\Integration;

use DateTimeImmutable;
use DateTimeZone;
use Glodvaka\Api\Application;
use Glodvaka\Api\Auth\InvalidTokenException;
use Glodvaka\Api\Auth\TokenVerifier;
use Glodvaka\Api\Config\ApplicationConfig;
use Glodvaka\Api\Config\PatreonMembershipConfig;
use Glodvaka\Api\Database\TransactionManager;
use Glodvaka\Api\Patreon\PatreonMembership;
use Glodvaka\Api\Patreon\PatreonMembershipRepository;
use GuzzleHttp\Client;
use GuzzleHttp\ClientInterface;
use GuzzleHttp\Handler\MockHandler;
use GuzzleHttp\HandlerStack;
use PDO;
use PHPUnit\Framework\TestCase;
use Psr\Http\Message\ResponseInterface;
use Slim\App;
use Slim\Psr7\Factory\ServerRequestFactory;

final class WhoAmIApiTest extends TestCase
{
  private PDO $pdo;
  private App $app;
  private string $aliceUid;
  private string $bobUid;
  private string $campaignId;
  private string $patreonId;
  private PatreonMembershipRepository $memberships;

  protected function setUp(): void
  {
    $dsn = getenv('GLODVAKA_TEST_DB_DSN');
    if ($dsn === false || !str_starts_with($dsn, 'mysql:') ||
      !preg_match('/(?:^mysql:|;)dbname=[a-zA-Z0-9_]+_test(?:;|$)/', $dsn)) {
      self::fail('Set GLODVAKA_TEST_DB_DSN to an explicitly dedicated *_test MariaDB database.');
    }

    $this->pdo = new PDO($dsn, getenv('GLODVAKA_TEST_DB_USER') ?: '', getenv('GLODVAKA_TEST_DB_PASSWORD') ?: '', [
      PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
      PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
      PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    $suffix = bin2hex(random_bytes(12));
    $this->aliceUid = 'whoami-alice-' . $suffix;
    $this->bobUid = 'whoami-bob-' . $suffix;
    $this->patreonId = 'whoami-patreon-' . $suffix;
    $this->campaignId = (string)random_int(1000000000000000, 9999999999999999);
    $this->memberships = new PatreonMembershipRepository($this->pdo, new TransactionManager($this->pdo));

    $verifier = new class($this->aliceUid, $this->bobUid) implements TokenVerifier {
      public function __construct(private string $alice, private string $bob)
      {
      }

      public function verify(string $idToken): string
      {
        return match ($idToken) {
          'alice-token' => $this->alice,
          'bob-token' => $this->bob,
          default => throw new InvalidTokenException('Invalid test token'),
        };
      }
    };

    $this->app = Application::create([
      ApplicationConfig::class => new ApplicationConfig(
        environment: 'test',
        debug: false,
        firebaseProjectId: 'glodvaka-test',
        allowedOrigins: ['https://play.glodvaka.com'],
      ),
      // No creator token file is needed to read the synchronized membership.
      PatreonMembershipConfig::class => new PatreonMembershipConfig($this->campaignId, '100', '200', ''),
      TokenVerifier::class => $verifier,
      PDO::class => $this->pdo,
      ClientInterface::class => new Client(['handler' => HandlerStack::create(new MockHandler())]),
    ]);
  }

  protected function tearDown(): void
  {
    if (isset($this->pdo, $this->aliceUid, $this->bobUid)) {
      $find = $this->pdo->prepare(
        'SELECT user_id FROM user_identities WHERE provider = ? AND provider_uid IN (?, ?)',
      );
      $find->execute(['firebase:glodvaka-test', $this->aliceUid, $this->bobUid]);
      $delete = $this->pdo->prepare('DELETE FROM users WHERE id = ?');
      foreach ($find->fetchAll(PDO::FETCH_COLUMN) as $id) {
        $delete->execute([$id]);
      }
    }
    if (isset($this->pdo, $this->campaignId)) {
      $this->pdo->prepare('DELETE FROM patreon_memberships WHERE campaign_id = ?')->execute([$this->campaignId]);
      $this->pdo->prepare('DELETE FROM patreon_membership_sync WHERE campaign_id = ?')->execute([$this->campaignId]);
    }
  }

  public function testRequiresAuthenticationAndDoesNotCacheAccountResponses(): void
  {
    foreach ([null, 'invalid-token'] as $token) {
      $response = $this->request($token);
      self::assertSame(401, $response->getStatusCode());
      self::assertSame('no-store', $response->getHeaderLine('Cache-Control'));
    }

    $response = $this->request('alice-token');
    self::assertSame(200, $response->getStatusCode());
    self::assertSame('no-store', $response->getHeaderLine('Cache-Control'));
  }

  public function testComplimentaryMembershipIsAccountSpecificAndDoesNotRequirePatreon(): void
  {
    $alice = $this->whoAmI('alice-token');
    $bob = $this->whoAmI('bob-token');
    self::assertNotSame($alice['user']['id'], $bob['user']['id']);
    self::assertSame(false, $alice['patreon']['connected']);
    self::assertSame('inactive', $alice['membership']['status']);

    $this->pdo->prepare('INSERT INTO membership_grants (user_id, granted_at, reason) VALUES (?, UTC_TIMESTAMP(3), ?)')
      ->execute([$alice['user']['id'], 'internal note']);

    $active = $this->whoAmI('alice-token');
    self::assertSame('active', $active['membership']['status']);
    self::assertSame(false, $active['patreon']['connected']);
    self::assertSame(['status', 'verifiedAt'], array_keys($active['membership']));
    self::assertSame('inactive', $this->whoAmI('bob-token')['membership']['status']);

    $this->pdo->prepare('UPDATE membership_grants SET expires_at = UTC_TIMESTAMP(3) WHERE user_id = ?')
      ->execute([$alice['user']['id']]);

    self::assertSame('inactive', $this->whoAmI('alice-token')['membership']['status']);
  }

  public function testReadUsesTheLatestCompletePatreonSnapshot(): void
  {
    $aliceId = $this->whoAmI('alice-token')['user']['id'];
    $this->pdo->prepare('INSERT INTO patreon_connections (user_id, patreon_user_id) VALUES (?, ?)')
      ->execute([$aliceId, $this->patreonId]);

    $pending = $this->whoAmI('alice-token');
    self::assertSame(true, $pending['patreon']['connected']);
    self::assertSame('unverifiable', $pending['membership']['status']);
    self::assertNull($pending['membership']['verifiedAt']);

    // The creator campaign includes both eligible tiers.
    foreach (['100', '200', '300'] as $tier) {
      $this->snapshot([$tier]);
      $result = $this->whoAmI('alice-token');
      self::assertSame($tier === '300' ? 'inactive' : 'active', $result['membership']['status']);
      self::assertNotNull($result['membership']['verifiedAt']);
    }

    $this->snapshot(['100'], '-31 minutes');
    self::assertSame('unverifiable', $this->whoAmI('alice-token')['membership']['status']);

    $this->snapshot(['100']);
    self::assertSame('active', $this->whoAmI('alice-token')['membership']['status']);

    $this->memberships->replaceSnapshot($this->campaignId, [], new DateTimeImmutable('now', new DateTimeZone('UTC')));
    self::assertSame('inactive', $this->whoAmI('alice-token')['membership']['status']);

    $this->snapshot(['100']);
    $this->pdo->prepare('DELETE FROM patreon_connections WHERE user_id = ?')->execute([$aliceId]);

    $disconnected = $this->whoAmI('alice-token');
    self::assertSame(false, $disconnected['patreon']['connected']);
    self::assertSame('inactive', $disconnected['membership']['status']);

    // A grant can subsequently activate the same account without a link.
    $this->pdo->prepare('INSERT INTO membership_grants (user_id, granted_at) VALUES (?, UTC_TIMESTAMP(3))')
      ->execute([$aliceId]);
    self::assertSame('active', $this->whoAmI('alice-token')['membership']['status']);
  }

  private function snapshot(array $tiers, string $age = 'now'): void
  {
    $this->memberships->replaceSnapshot($this->campaignId, [
      new PatreonMembership($this->patreonId, 'member-' . $this->patreonId, 'active_patron', $tiers),
    ], new DateTimeImmutable($age, new DateTimeZone('UTC')));
  }

  private function request(?string $token): ResponseInterface
  {
    $request = (new ServerRequestFactory())->createServerRequest('GET', '/v1/whoami');
    if ($token !== null) $request = $request->withHeader('Authorization', 'Bearer ' . $token);

    return $this->app->handle($request);
  }

  private function whoAmI(string $token): array
  {
    $response = $this->request($token);
    self::assertSame(200, $response->getStatusCode(), (string)$response->getBody());
    return json_decode((string)$response->getBody(), true, 512, JSON_THROW_ON_ERROR);
  }
}
