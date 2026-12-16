<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http;

use Glodvaka\Api\Http\Controller\ConfigController;
use Glodvaka\Api\Http\Controller\GameSaveController;
use Glodvaka\Api\Http\Controller\GameSaveBackupController;
use Glodvaka\Api\Http\Controller\HealthController;
use Glodvaka\Api\Middleware\AuthorizationMiddleware;
use Psr\Container\ContainerInterface;
use Slim\App;
use Slim\Routing\RouteCollectorProxy;

final class Routes
{
    /**
     * @param App<ContainerInterface> $app
     */
    public static function register(
        App                     $app,
        AuthorizationMiddleware $auth,
    ): void
    {
        $app->group(
            '/api/v1',
            static function (RouteCollectorProxy $routes) use ($auth): void {
                // Public endpoints
                $routes->get('/health', HealthController::class);
                $routes->get('/config', ConfigController::class);

                // Authenticated endpoints
                $routes->group(
                    '',
                    static function (RouteCollectorProxy $protected): void {
                        $protected->get("/save", [GameSaveController::class, 'retrieveSave']);
                        $protected->put("/save", [GameSaveController::class, 'updateSave']);
                        $protected->post("/save/resolve", [GameSaveController::class, 'overwriteSave']);
                        $protected->delete("/save", [GameSaveController::class, 'deleteSave']);

                        $protected->get("/backups", [GameSaveBackupController::class, 'retrieveBackups']);
                        $protected->post("/backups/{id}/restore", [GameSaveBackupController::class, 'restoreBackup']);
                    }
                )->add($auth);
            }
        );
    }
}
