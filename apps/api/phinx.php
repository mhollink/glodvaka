<?php

declare(strict_types=1);

use Dotenv\Dotenv;
use Glodvaka\Api\Config\DatabaseConfig;

require_once __DIR__ . '/vendor/autoload.php';

Dotenv::createImmutable(__DIR__)->safeLoad();

$config = DatabaseConfig::fromEnvironment();

return [
    'paths' => [
        'migrations' => __DIR__ . '/migrations',
    ],
    'environments' => [
        'default_migration_table' => 'phinxlog',
        'default_environment' => 'default',
        'default' => [
            'adapter' => 'mysql',
            'host' => $config->host,
            'name' => $config->database,
            'user' => $config->username,
            'pass' => $config->password,
            'port' => $config->port,
            'charset' => 'utf8mb4',
            'collation' => 'utf8mb4_unicode_ci',
        ],
    ],
    'version_order' => 'creation',
];