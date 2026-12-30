<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

final readonly class PatreonService
{
  public function __construct(
    private PatreonConnectionRepository $repository
  )
  {
  }

  public function isConnected(int $userId): bool
  {
    return $this->repository->findByUserId($userId) !== null;
  }

  /**
   * Returns the Patreon authorization URL for the authenticated game account.
   */
  public function connect(int $userId): string
  {
    throw new PatreonNotImplementedException('Patreon authorization is not implemented.');
  }

  /**
   * Returns a trusted GLÓÐVAKA frontend redirect URL.
   *
   * The implementation must validate and consume the OAuth state, including
   * its user and browser binding, before exchanging a code or linking an account.
   *
   * @param array<array-key, mixed> $queryParams
   */
  public function callback(array $queryParams): string
  {
    throw new PatreonNotImplementedException('Patreon authorization callback is not implemented.');
  }

  public function disconnect(int $userId): void
  {
    $this->repository->deleteByUserId($userId);
  }
}
