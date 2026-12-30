<?php

declare(strict_types=1);

namespace Glodvaka\Api\Tests\Integration;

use DateTimeImmutable;
use Glodvaka\Api\Config\PatreonConfig;
use Glodvaka\Api\Config\PatreonMembershipConfig;
use Glodvaka\Api\Database\TransactionManager;
use Glodvaka\Api\Patreon\PatreonCampaignClient;
use Glodvaka\Api\Patreon\PatreonCreatorTokenStore;
use Glodvaka\Api\Patreon\PatreonException;
use Glodvaka\Api\Patreon\PatreonMembership;
use Glodvaka\Api\Patreon\PatreonMembershipRepository;
use Glodvaka\Api\Patreon\PatreonMembershipSynchronizer;
use GuzzleHttp\Client;
use GuzzleHttp\Handler\MockHandler;
use GuzzleHttp\HandlerStack;
use GuzzleHttp\Psr7\Response;
use PDO;
use PHPUnit\Framework\TestCase;

final class PatreonMembershipSynchronizationTest extends TestCase
{
  private PDO $pdo;
  private string $campaignId;
  private string $directory;
  private PatreonMembershipConfig $config;
  private PatreonCreatorTokenStore $tokens;
  private PatreonMembershipRepository $repository;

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
    $this->campaignId = (string)random_int(1000000000000000, 9999999999999999);
    $this->directory = sys_get_temp_dir() . '/patreon-test-' . bin2hex(random_bytes(12));
    self::assertTrue(mkdir($this->directory, 0700));
    $path = $this->directory . '/tokens.json';
    self::assertNotFalse(file_put_contents($path, '{"access_token":"old-access","refresh_token":"old-refresh"}'));
    self::assertTrue(chmod($path, 0600));

    $this->config = new PatreonMembershipConfig($this->campaignId, '100', '200', $path);
    $this->tokens = new PatreonCreatorTokenStore($this->config);
    $this->repository = new PatreonMembershipRepository($this->pdo, new TransactionManager($this->pdo));
  }

  protected function tearDown(): void
  {
    if (isset($this->pdo, $this->campaignId)) {
      $this->pdo->prepare('DELETE FROM patreon_memberships WHERE campaign_id = ?')->execute([$this->campaignId]);
      $this->pdo->prepare('DELETE FROM patreon_membership_sync WHERE campaign_id = ?')->execute([$this->campaignId]);
    }
    if (isset($this->directory) && is_dir($this->directory)) {
      foreach (glob($this->directory . '/*') ?: [] as $file) unlink($file);
      rmdir($this->directory);
    }
  }

  public function testUnlinkedSubscriptionsAreSavedAndRemovedOnlyByCompleteSnapshots(): void
  {
    self::assertNull($this->repository->snapshotVerifiedAt($this->campaignId));

    self::assertSame(1, $this->synchronizer($this->page([$this->member('100')], 1))->synchronize());

    // No GLÓÐVAKA account or Patreon connection was created.
    $member = $this->repository->findByPatreonUserId($this->campaignId, 'unlinked-user');
    self::assertNotNull($member);
    self::assertTrue($member->hasEligibleTier($this->config->eligibleTierIds()));
    self::assertNotNull($this->repository->snapshotVerifiedAt($this->campaignId));

    self::assertSame(0, $this->synchronizer($this->page([], 0))->synchronize());
    self::assertNull($this->repository->findByPatreonUserId($this->campaignId, 'unlinked-user'));
    self::assertNotNull($this->repository->snapshotVerifiedAt($this->campaignId));
  }

  public function testFailedLaterPageLeavesMembershipAndVerificationTimeUntouched(): void
  {
    $previous = new DateTimeImmutable('2026-01-01T10:00:00Z');
    $this->repository->replaceSnapshot($this->campaignId, [
      new PatreonMembership('old-user', 'old-member', 'active_patron', ['200']),
    ], $previous);

    try {
      $this->synchronizer($this->page([$this->member('100')], 2, 'next'), new Response(503))->synchronize();
      self::fail('Expected synchronization to fail');
    } catch (PatreonException $exception) {
      self::assertSame('patreon_provider_error', $exception->error);
    }

    self::assertEquals($previous, $this->repository->snapshotVerifiedAt($this->campaignId));
    self::assertNotNull($this->repository->findByPatreonUserId($this->campaignId, 'old-user'));
    self::assertNull($this->repository->findByPatreonUserId($this->campaignId, 'unlinked-user'));
  }

  public function testRotatedCreatorTokenIsPersistedEvenWhenRetryFails(): void
  {
    try {
      $this->synchronizer(
        new Response(401),
        new Response(200, [], '{"access_token":"new-access","refresh_token":"new-refresh"}'),
        new Response(503),
      )->synchronize();
      self::fail('Expected synchronization to fail');
    } catch (PatreonException $exception) {
      self::assertSame('patreon_provider_error', $exception->error);
    }

    $tokens = $this->tokens->exclusive(fn() => $this->tokens->read());
    self::assertSame('new-access', $tokens->accessToken);
    self::assertSame('new-refresh', $tokens->refreshToken);
    self::assertNull($this->repository->snapshotVerifiedAt($this->campaignId));
  }

  private function synchronizer(Response ...$responses): PatreonMembershipSynchronizer
  {
    return new PatreonMembershipSynchronizer(
      $this->config,
      new PatreonCampaignClient(
        new PatreonConfig('client-id', 'client-secret', '', ''),
        new Client(['handler' => HandlerStack::create(new MockHandler($responses))]),
      ),
      $this->tokens,
      $this->repository,
    );
  }

  private function member(string $tierId): array
  {
    return [
      'type' => 'member',
      'id' => 'member-uuid',
      'attributes' => ['patron_status' => 'active_patron'],
      'relationships' => [
        'user' => ['data' => ['type' => 'user', 'id' => 'unlinked-user']],
        'currently_entitled_tiers' => ['data' => [['type' => 'tier', 'id' => $tierId]]],
      ],
    ];
  }

  private function page(array $members, int $total, ?string $next = null): Response
  {
    return new Response(200, [], json_encode([
      'data' => $members,
      'meta' => ['pagination' => ['total' => $total, 'cursors' => ['next' => $next]]],
    ], JSON_THROW_ON_ERROR));
  }
}
