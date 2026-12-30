<?php

declare(strict_types=1);

namespace Glodvaka\Api\Patreon;

use Glodvaka\Api\Config\PatreonMembershipConfig;
use Throwable;

final readonly class PatreonCreatorTokenStore
{
  public function __construct(private PatreonMembershipConfig $config)
  {
  }

  /**
   * All campaign refreshes on this deployment must share this lock. The
   * separate lock file is stable even when the credential file is replaced.
   *
   * @template T
   * @param callable(): T $operation
   * @return T
   */
  public function exclusive(callable $operation): mixed
  {
    $this->config->assertConfigured();
    $directory = dirname($this->config->creatorTokenFile);
    $mode = @fileperms($directory);
    if (!is_dir($directory) || $mode === false || ($mode & 0077) !== 0) {
      throw new PatreonException('patreon_creator_token_storage_invalid', 503);
    }

    $path = $this->config->creatorTokenFile . '.lock';
    if (is_link($path)) throw new PatreonException('patreon_creator_token_storage_invalid', 503);
    $previous = umask(0077);
    try {
      $lock = @fopen($path, 'c');
    } finally {
      umask($previous);
    }
    if ($lock === false) throw new PatreonException('patreon_creator_token_storage_invalid', 503);

    try {
      if (!flock($lock, LOCK_EX | LOCK_NB)) {
        throw new PatreonException('patreon_membership_sync_busy', 503);
      }
      return $operation();
    } finally {
      fclose($lock);
    }
  }

  // Call with the exclusive lock held.
  public function read(): PatreonCreatorTokens
  {
    $path = $this->config->creatorTokenFile;
    clearstatcache(true, $path);
    $mode = @fileperms($path);
    if (is_link($path) || !is_file($path) || $mode === false || ($mode & 0077) !== 0) {
      throw new PatreonException('patreon_creator_token_storage_invalid', 503);
    }

    try {
      $contents = @file_get_contents($path, false, null, 0, 32768);
      if ($contents === false) throw new PatreonException('patreon_creator_token_storage_invalid', 503);

      return PatreonCreatorTokens::fromPayload(json_decode($contents, false, 512, JSON_THROW_ON_ERROR));
    } catch (PatreonException $exception) {
      throw $exception;
    } catch (Throwable) {
      throw new PatreonException('patreon_creator_token_invalid', 503);
    }
  }

  // Persist both rotated credentials before issuing another provider request.
  public function write(PatreonCreatorTokens $tokens): void
  {
    $path = $this->config->creatorTokenFile;
    $directory = dirname($path);
    $temporary = @tempnam($directory, '.patreon-');
    if ($temporary === false) {
      throw new PatreonException('patreon_creator_token_storage_invalid', 503);
    }

    try {
      $contents = json_encode([
        'access_token' => $tokens->accessToken,
        'refresh_token' => $tokens->refreshToken,
      ], JSON_THROW_ON_ERROR);

      if (dirname($temporary) !== $directory || !@chmod($temporary, 0600) ||
        @file_put_contents($temporary, $contents) !== strlen($contents) ||
        !@rename($temporary, $path)) {
        throw new PatreonException('patreon_creator_token_storage_invalid', 503);
      }
    } catch (Throwable) {
      throw new PatreonException('patreon_creator_token_storage_invalid', 503);
    } finally {
      if (is_file($temporary)) @unlink($temporary);
    }
  }
}
