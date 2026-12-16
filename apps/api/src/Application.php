<?php

declare(strict_types=1);

namespace Glodvaka\Api;

use DI\Bridge\Slim\Bridge;
use DI\ContainerBuilder;
use Exception;
use Glodvaka\Api\Config\ApplicationConfig;
use Glodvaka\Api\Config\Dependencies;
use Glodvaka\Api\Http\ApiErrorHandler;
use Glodvaka\Api\Http\Routes;
use Glodvaka\Api\Middleware\CorsMiddleware;
use Glodvaka\Api\Middleware\AuthorizationMiddleware;
use Psr\Container\ContainerInterface;
use Slim\App;

final class Application
{
    /**
     * @param array<string, mixed> $overrides
     * @return App<ContainerInterface>
     * @throws Exception
     */
    public static function create(array $overrides = []): App
    {
        $builder = new ContainerBuilder();
        $builder->addDefinitions(Dependencies::definitions());

        if ($overrides !== []) {
            $builder->addDefinitions($overrides);
        }

        $container = $builder->build();
        $app = Bridge::create($container);

        $config = $container->get(ApplicationConfig::class);
        $auth = $container->get(AuthorizationMiddleware::class);
        $cors = $container->get(CorsMiddleware::class);

        Routes::register($app, $auth);

        $app->addRoutingMiddleware();
        $errorMiddleware = $app->addErrorMiddleware($config->debug, true, $config->debug);
        $errorMiddleware->setDefaultErrorHandler(new ApiErrorHandler($app->getResponseFactory()));
        $app->add($cors);

        return $app;
    }
}