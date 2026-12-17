<?php

declare(strict_types=1);

namespace Glodvaka\Api\User;

final readonly class User
{
    public function __construct(
        public int $id,
    ) {
    }
}