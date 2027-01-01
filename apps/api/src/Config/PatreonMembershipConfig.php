<?php

declare(strict_types=1);

namespace Glodvaka\Api\Config;

use Glodvaka\Api\Patreon\PatreonException;

final readonly class PatreonMembershipConfig
{
  public function __construct(
    public string $campaignId,
    public string $regularTierId,
    public string $earlySupporterTierId,
    public string $creatorTokenFile,
  )
  {
  }

  public static function fromEnvironment(): self
  {
    return new self(
      campaignId: $_ENV['PATREON_CAMPAIGN_ID'] ?? '',
      regularTierId: $_ENV['PATREON_REGULAR_TIER_ID'] ?? '',
      earlySupporterTierId: $_ENV['PATREON_EARLY_SUPPORTER_TIER_ID'] ?? '',
      creatorTokenFile: $_ENV['PATREON_CREATOR_TOKEN_FILE'] ?? '',
    );
  }

  // Account lookup does not need access to creator credentials.
  public function hasEligibilityConfiguration(): bool
  {
    foreach ([$this->campaignId, $this->regularTierId, $this->earlySupporterTierId] as $id) {
      if (!preg_match('/\A[0-9]{1,255}\z/', $id)) {
        return false;
      }
    }

    return $this->regularTierId !== $this->earlySupporterTierId;
  }

  public function assertConfigured(): void
  {
    if (!$this->hasEligibilityConfiguration() ||
      !str_starts_with($this->creatorTokenFile, '/') ||
      str_contains($this->creatorTokenFile, "\0")) {
      throw new PatreonException('patreon_membership_not_configured', 503);
    }
  }

  /** @return list<string> */
  public function eligibleTierIds(): array
  {
    return [$this->regularTierId, $this->earlySupporterTierId];
  }
}
