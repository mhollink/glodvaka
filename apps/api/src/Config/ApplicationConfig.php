<?php

declare(strict_types=1);

namespace Glodvaka\Api\Config;

final readonly class ApplicationConfig
{
    /**
     * @param non-empty-string $firebaseProjectId
     * @param list<string> $allowedOrigins
     */
    public function __construct(
        public string $environment,
        public bool $debug,
        public string $firebaseProjectId,
        public array $allowedOrigins,
    ) {
        if (trim($firebaseProjectId) === '') {
            throw new \InvalidArgumentException(
                'Firebase project ID cannot be empty',
            );
        }
    }

    public static function fromEnvironment(): self
    {
        return new self(
            environment: $_ENV['APP_ENV'] ?? 'production',
            debug: filter_var(
                $_ENV['APP_DEBUG'] ?? 'false',
                FILTER_VALIDATE_BOOLEAN,
            ),
            firebaseProjectId: $_ENV['FIREBASE_PROJECT_ID'] ?? throw new \RuntimeException('Missing FIREBASE_PROJECT_ID'),
            allowedOrigins: array_values(array_filter(array_map(
                'trim',
                explode(',', $_ENV['CORS_ALLOWED_ORIGINS'] ?? ''),
            ))),
        );
    }
}