<?php

declare(strict_types=1);

use Dotenv\Dotenv;
use Glodvaka\Api\Application;

header_remove('X-Powered-By');

require dirname(__DIR__) . '/vendor/autoload.php';

// Load environment configuration from the project root.
Dotenv::createImmutable(dirname(__DIR__))->safeLoad();

Application::create()->run();