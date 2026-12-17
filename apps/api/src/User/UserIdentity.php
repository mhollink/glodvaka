<?php

declare(strict_types=1);

namespace Glodvaka\Api\User;

final readonly class UserIdentity
{
    public function __construct(
        public int $userId,
        public string $provider,
        public string $providerUid,
    ) {
    }
}