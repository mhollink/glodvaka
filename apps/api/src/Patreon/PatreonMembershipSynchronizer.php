<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

use DateTimeImmutable;
use DateTimeZone;
use Glodvaka\Api\Config\PatreonMembershipConfig;

final readonly class PatreonMembershipSynchronizer
{
  public function __construct(
    private PatreonMembershipConfig $config,
    private PatreonCampaignClient $client,
    private PatreonCreatorTokenStore $tokens,
    private PatreonMembershipRepository $repository,
  )
  {
  }

  public function synchronize(): int
  {
    $this->config->assertConfigured();

    return $this->tokens->exclusive(function (): int {
      $tokens = $this->tokens->read();

      // The verification time is conservatively measured from the beginning
      // of the request, rather than extending it by the pagination duration.
      $verifiedAt = new DateTimeImmutable('now', new DateTimeZone('UTC'));
      try {
        $members = $this->client->retrieveMembers($this->config->campaignId, $tokens->accessToken);
      } catch (PatreonException $exception) {
        if ($exception->error !== 'patreon_creator_unauthorized') throw $exception;

        // Retry exactly once; a rotated refresh token must never be lost
        // merely because the subsequent campaign request fails.
        $tokens = $this->client->refreshCreatorTokens($tokens);
        $this->tokens->write($tokens);
        $members = $this->client->retrieveMembers($this->config->campaignId, $tokens->accessToken);
      }

      // External requests have finished. The repository publishes the whole
      // snapshot and its timestamp in one database transaction.
      $this->repository->replaceSnapshot($this->config->campaignId, $members, $verifiedAt);

      return count($members);
    });
  }
}
