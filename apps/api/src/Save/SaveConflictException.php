<?php

declare(strict_types=1);

namespace Glodvaka\Api\Save;

use RuntimeException;

final class SaveConflictException extends RuntimeException
{
    public function __construct(
        public readonly ?int $currentSaveId,
        public readonly ?int $currentRevision,
    ) {
        parent::__construct('The cloud save has changed.');
    }
}