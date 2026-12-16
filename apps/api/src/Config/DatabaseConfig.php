<?php

declare(strict_types=1);

namespace Glodvaka\Api\Config;

final readonly class DatabaseConfig
{
    public function __construct(
        public string $host,
        public int $port,
        public string $database,
        public string $username,
        public string $password,
    ) {
    }

    public static function fromEnvironment(): self
    {
        return new self(
            host: $_ENV['DB_HOST'] ?? '127.0.0.1',
            port: (int) ($_ENV['DB_PORT'] ?? 3306),
            database: $_ENV['DB_DATABASE'] ?? throw new \RuntimeException('Missing DB_DATABASE'),
            username: $_ENV['DB_USERNAME'] ?? throw new \RuntimeException('Missing DB_USERNAME'),
            password: $_ENV['DB_PASSWORD'] ?? '',
        );
    }

    public function dsn(): string
    {
        return sprintf(
            'mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
            $this->host,
            $this->port,
            $this->database,
        );
    }
}