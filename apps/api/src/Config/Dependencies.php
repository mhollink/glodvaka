<?php

declare(strict_types=1);

namespace Glodvaka\Api\Config;

use Glodvaka\Api\Auth\FirebaseTokenVerifier;
use Glodvaka\Api\Auth\TokenVerifier;
use Glodvaka\Api\Database\ConnectionFactory;
use Glodvaka\Api\Middleware\CorsMiddleware;
use GuzzleHttp\Client;
use GuzzleHttp\ClientInterface;
use Kreait\Firebase\JWT\IdTokenVerifier;
use PDO;


class Dependencies
{
  /**
   * @return array<string, mixed>
   */
  public static function definitions(): array
  {
    return [
      ApplicationConfig::class => static fn() => ApplicationConfig::fromEnvironment(),
      PatreonConfig::class => static fn() => PatreonConfig::fromEnvironment(),
      PatreonMembershipConfig::class => static fn() => PatreonMembershipConfig::fromEnvironment(),
      DatabaseConfig::class => static fn() => DatabaseConfig::fromEnvironment(),

      TokenVerifier::class => static fn(ApplicationConfig $config) => new FirebaseTokenVerifier(
        IdTokenVerifier::createWithProjectId($config->firebaseProjectId),
      ),

      CorsMiddleware::class => static fn(ApplicationConfig $config) => new CorsMiddleware($config->allowedOrigins),

      ClientInterface::class => static fn() => new Client(),

      PDO::class => static fn(ConnectionFactory $factory) => $factory->create(),
    ];
  }
}