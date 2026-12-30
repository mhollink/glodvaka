<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

use DateTimeImmutable;
use DateTimeZone;
use Glodvaka\Api\Config\PatreonConfig;
use Glodvaka\Api\Database\TransactionManager;
use Glodvaka\Api\User\UserRepository;
use PDOException;

final readonly class PatreonService
{
  public function __construct(
    private PatreonConnectionRepository $repository,
    private PatreonOAuthStateRepository $states,
    private PatreonClient $client,
    private PatreonConfig $config,
    private TransactionManager $transactions,
    private UserRepository $users,
  )
  {
  }

  public function isConnected(int $userId): bool
  {
    return $this->repository->findByUserId($userId) !== null;
  }

  public function connect(int $userId): PatreonAuthorization
  {
    $this->config->assertConfigured();

    $state = bin2hex(random_bytes(32));
    $browserToken = bin2hex(random_bytes(32));

    $this->states->deleteExpired();

    $this->transactions->execute(function () use ($userId, $state, $browserToken): void {
      // Serialize start, finalize and disconnect for this user.
      $this->lockUser($userId);

      if ($this->isConnected($userId)) {
        throw new PatreonException('patreon_already_connected', 409);
      }

      // Each user can have only one pending authorization.
      $this->states->deleteByUserId($userId);
      $this->states->create(new PatreonOAuthState(
        stateHash: hash('sha256', $state),
        userId: $userId,
        browserHash: hash('sha256', $browserToken),
      ));
    });

    return new PatreonAuthorization(
      authorizationUrl: $this->client->createAuthorizationUrl($state),
      browserToken: $browserToken,
    );
  }

  /**
   * @param array<array-key, mixed> $queryParams
   */
  public function callback(array $queryParams, mixed $browserToken): PatreonCallbackResult
  {
    $this->config->assertConfigured();

    $state = $queryParams['state'] ?? null;
    if (!$this->isRandomToken($state) || !$this->isRandomToken($browserToken)) {
      return $this->result('invalid_state', false);
    }

    $stateHash = hash('sha256', $state);
    $browserHash = hash('sha256', $browserToken);

    // Claim and commit before any external HTTP request. Replays cannot
    // proceed, and the database is never locked while talking to Patreon.
    $userId = $this->transactions->execute(
      fn(): ?int => $this->states->claim($stateHash, $browserHash),
    );

    if ($userId === null) {
      return $this->result('invalid_state', false);
    }

    try {
      if (array_key_exists('error', $queryParams)) {
        return $this->result(
          $queryParams['error'] === 'access_denied' ? 'cancelled' : 'provider_error',
        );
      }

      $code = $queryParams['code'] ?? null;
      if (!is_string($code) || trim($code) === '' || strlen($code) > 4096) {
        return $this->result('invalid_callback');
      }

      $accessToken = $this->client->exchangeAuthorizationCode($code);
      $identity = $this->client->retrieveIdentity($accessToken);

      // Tokens are used only for the identity request and are never persisted.
      unset($accessToken);

      $this->transactions->execute(function () use ($userId, $stateHash, $identity): void {
        $this->lockUser($userId);

        // A new connect/disconnect can invalidate the claim during the
        // network exchange. In that case the callback must not create a link.
        if (!$this->states->consumeClaim($stateHash, $userId)) {
          throw new PatreonException('patreon_invalid_state', 400);
        }

        if ($this->isConnected($userId) ||
          $this->repository->findByPatreonUserId($identity->userId) !== null) {
          throw new PatreonException('patreon_already_connected', 409);
        }

        // Database uniqueness remains authoritative if two users race.
        $this->repository->create(new PatreonConnection(
          userId: $userId,
          patreonUserId: $identity->userId,
          connectedAt: new DateTimeImmutable('now', new DateTimeZone('UTC')),
        ));
      });

      return $this->result('connected');
    } catch (PatreonException $exception) {
      return $this->result(match ($exception->error) {
        'patreon_already_connected' => 'already_connected',
        'patreon_invalid_state' => 'invalid_state',
        default => 'provider_error',
      });
    } catch (PDOException $exception) {
      if (($exception->errorInfo[1] ?? null) !== 1062) throw $exception;
      return $this->result('already_connected');
    } finally {
      // A failure or cancellation must not permit retrying the same code.
      // Delete only this claim, never a newer request for the same user.
      $this->states->deleteByHash($stateHash);
    }
  }

  public function disconnect(int $userId): void
  {
    $this->transactions->execute(function () use ($userId): void {
      $this->lockUser($userId);
      $this->states->deleteByUserId($userId);
      $this->repository->deleteByUserId($userId);
    });
  }

  private function lockUser(int $userId): void
  {
    if ($this->users->findById($userId, forUpdate: true) === null) {
      throw new PatreonException('patreon_invalid_state', 400);
    }
  }

  /** @phpstan-assert-if-true string $value */
  private function isRandomToken(mixed $value): bool
  {
    return is_string($value) && preg_match('/\A[a-f0-9]{64}\z/', $value) === 1;
  }

  private function result(string $status, bool $clearCookie = true): PatreonCallbackResult
  {
    return new PatreonCallbackResult(
      redirectUrl: $this->config->returnUri . '?' . http_build_query(['patreon' => $status]),
      clearCookie: $clearCookie,
    );
  }
}
