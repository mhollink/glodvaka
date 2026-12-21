<?php

declare(strict_types=1);

namespace Glodvaka\Api\Save;

final readonly class GameSaveBackup
{
  public function __construct(
    public int $id,
    public int $gameSaveId,
    public ?int $revision,
    public ?string $saveData,
    public int $schemaVersion,
    public ?string $deviceId,
    public ?string $deviceName,
    public string $reason,
    public string $createdAt,
  )
  {
  }
}
