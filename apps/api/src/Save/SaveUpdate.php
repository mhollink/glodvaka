<?php

declare(strict_types=1);

namespace Glodvaka\Api\Save;

final readonly class SaveUpdate
{
    public function __construct(
        public ?int $saveId,
        public ?int $baseRevision,
        public string $saveData,
        public int $schemaVersion,
        public string $deviceId,
        public ?string $deviceName,
    ) {
    }
}