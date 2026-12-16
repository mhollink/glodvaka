<?php

declare(strict_types=1);

namespace Glodvaka\Api\Config;

final class CorsConfig
{
    /** @var list<string> */
    public const ALLOWED_ORIGINS = [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'https://editor.hollink.dev',
    ];
}