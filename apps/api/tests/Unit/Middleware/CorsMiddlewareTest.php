<?php

declare(strict_types=1);

namespace Glodvaka\Api\Tests\Unit\Middleware;

use Glodvaka\Api\Application;
use Glodvaka\Api\Config\ApplicationConfig;
use PDO;
use PHPUnit\Framework\TestCase;
use Slim\Psr7\Factory\ServerRequestFactory;

final class CorsMiddlewareTest extends TestCase
{
  public function testAllowedPreflightDoesNotRequireAuthenticationOrDatabase(): void
  {
    $app = $this->application();
    $request = (new ServerRequestFactory())->createServerRequest('OPTIONS', '/v1/save')
      ->withHeader('Origin', 'https://play.glodvaka.com')
      ->withHeader('Access-Control-Request-Method', 'PUT')
      ->withHeader('Access-Control-Request-Headers', 'Authorization, Content-Type');

    $response = $app->handle($request);

    self::assertSame(204, $response->getStatusCode());
    self::assertFalse($response->hasHeader('Access-Control-Allow-Credentials'));
    self::assertSame('https://play.glodvaka.com', $response->getHeaderLine('Access-Control-Allow-Origin'));
    self::assertStringContainsString('Authorization', $response->getHeaderLine('Access-Control-Allow-Headers'));
    self::assertStringContainsString('PUT', $response->getHeaderLine('Access-Control-Allow-Methods'));
  }

  public function testPatreonPreflightAllowsCredentialsOnlyForTrustedOrigins(): void
  {
    $app = $this->application();
    $request = (new ServerRequestFactory())->createServerRequest('OPTIONS', '/v1/patreon/connect')
      ->withHeader('Access-Control-Request-Method', 'POST')
      ->withHeader('Access-Control-Request-Headers', 'Authorization');

    $allowed = $app->handle($request->withHeader('Origin', 'https://play.glodvaka.com'));
    self::assertSame(204, $allowed->getStatusCode());
    self::assertSame('true', $allowed->getHeaderLine('Access-Control-Allow-Credentials'));

    $denied = $app->handle($request->withHeader('Origin', 'https://other.example'));
    self::assertSame(403, $denied->getStatusCode());
    self::assertFalse($denied->hasHeader('Access-Control-Allow-Credentials'));
  }

  public function testDisallowedOriginReceivesNoCorsPermission(): void
  {
    $app = $this->application();
    $request = (new ServerRequestFactory())->createServerRequest('OPTIONS', '/v1/save')
      ->withHeader('Origin', 'https://other.example')
      ->withHeader('Access-Control-Request-Method', 'PUT');

    $response = $app->handle($request);

    self::assertSame(403, $response->getStatusCode());
    self::assertFalse($response->hasHeader('Access-Control-Allow-Origin'));
  }

  public function testUnsupportedMethodIsRejected(): void
  {
    $app = $this->application();
    $request = (new ServerRequestFactory())->createServerRequest('OPTIONS', '/v1/save')
      ->withHeader('Origin', 'https://play.glodvaka.com')
      ->withHeader('Access-Control-Request-Method', 'TRACE');

    self::assertSame(405, $app->handle($request)->getStatusCode());
  }

  private function application(): \Slim\App
  {
    return Application::create([
      ApplicationConfig::class => new ApplicationConfig(
        environment: 'test',
        debug: false,
        firebaseProjectId: 'glodvaka-test',
        allowedOrigins: ['https://play.glodvaka.com'],
      ),
      PDO::class => static function (): PDO {
        throw new \RuntimeException('Database must not be initialized for preflight.');
      },
    ]);
  }
}
