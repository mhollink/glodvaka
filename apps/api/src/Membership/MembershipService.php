<?php

declare(strict_types=1);

namespace Glodvaka\Api\Membership;

use DateTimeImmutable;
use DateTimeZone;
use Glodvaka\Api\Config\PatreonMembershipConfig;

final readonly class MembershipService
{
  public function __construct(
    private MembershipRepository $repository,
    private PatreonMembershipConfig $config,
  )
  {
  }

  public function retrieve(int $userId): ?AccountMembership
  {
    $snapshot = $this->repository->findByUserId($userId, $this->config->campaignId);
    if ($snapshot === null) return null;

    return MembershipPolicy::resolve(
      $snapshot,
      $this->config->hasEligibilityConfiguration() ? $this->config->eligibleTierIds() : [],
      new DateTimeImmutable('now', new DateTimeZone('UTC')),
    );
  }
}
