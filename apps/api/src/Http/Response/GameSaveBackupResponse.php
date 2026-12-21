<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http\Response;

use DateTimeImmutable;
use DateTimeZone;
use Glodvaka\Api\Save\GameSaveBackup;

final class GameSaveBackupResponse
{
  /** @return array<string, mixed> */
  public static function metadata(GameSaveBackup $backup): array
  {
    return [
      'backupId' => $backup->id,
      'saveId' => $backup->gameSaveId,
      'revision' => $backup->revision,
      'schemaVersion' => $backup->schemaVersion,
      'deviceId' => $backup->deviceId,
      'deviceName' => $backup->deviceName,
      'reason' => $backup->reason,
      'createdAt' => (new DateTimeImmutable($backup->createdAt, new DateTimeZone('UTC')))
        ->format('Y-m-d\TH:i:s.v\Z'),
    ];
  }

  /** @return array<string, mixed> */
  public static function full(GameSaveBackup $backup): array
  {
    return [
      ...self::metadata($backup),
      'save' => json_decode($backup->saveData ?? 'null', false, 512, JSON_THROW_ON_ERROR),
    ];
  }
}
