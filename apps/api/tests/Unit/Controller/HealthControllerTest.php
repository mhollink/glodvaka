<?php

declare(strict_types=1);

namespace Glodvaka\Api\Tests\Controller;

use Glodvaka\Api\Application;
use Glodvaka\Api\Config\ApplicationConfig;
use PDO;
use PHPUnit\Framework\TestCase;
use Slim\Psr7\Factory\ServerRequestFactory;

final class HealthControllerTest extends TestCase
{
    public function testHealthEndpoint(): void
    {
        $app = Application::create([
            ApplicationConfig::class => new ApplicationConfig(
                environment: 'test',
                debug: false,
                firebaseProjectId: 'glodvaka-test',
                allowedOrigins: [],
            ),
        ]);

        $request = (new ServerRequestFactory())
            ->createServerRequest('GET', '/api/v1/health');

        $response = $app->handle($request);

        self::assertSame(200, $response->getStatusCode());

        self::assertSame(
            ['status' => 'UP'],
            json_decode(
                (string) $response->getBody(),
                true,
                512,
                JSON_THROW_ON_ERROR
            )
        );
    }

    public function testHealthEndpointDoesNotRequireDatabase(): void
    {
        $app = Application::create([
            ApplicationConfig::class => new ApplicationConfig(
                environment: 'test',
                debug: false,
                firebaseProjectId: 'glodvaka-test',
                allowedOrigins: [],
            ),

            PDO::class => static function (): PDO {
                throw new \RuntimeException(
                    'Database should not be initialized.',
                );
            },
        ]);

        $request = (new ServerRequestFactory())
            ->createServerRequest('GET', '/api/v1/health');

        $response = $app->handle($request);

        self::assertSame(200, $response->getStatusCode());
    }
}