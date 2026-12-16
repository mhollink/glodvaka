<?php

declare(strict_types=1);

namespace Glodvaka\Api\Database;

use Glodvaka\Api\Config\DatabaseConfig;
use PDO;

final readonly class ConnectionFactory
{
    public function __construct(
        private DatabaseConfig $config,
    ) {
    }

    public function create(): PDO
    {
        return new PDO(
            $this->config->dsn(),
            $this->config->username,
            $this->config->password,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ],
        );
    }
}