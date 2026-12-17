<?php

declare(strict_types=1);

namespace Glodvaka\Api\Save;

final readonly class GameSave
{
    public function __construct(
        public int $id,
        public int $userId,
        public int $revision,
        public string $saveData,
        public int $schemaVersion,
        public string $deviceId,
        public ?string $deviceName,
        public string $createdAt,
        public string $updatedAt,
    ) {
    }
}