<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http;

use Glodvaka\Api\Http\Controller\ConfigController;
use Glodvaka\Api\Http\Controller\GameSaveBackupController;
use Glodvaka\Api\Http\Controller\GameSaveController;
use Glodvaka\Api\Http\Controller\HealthController;
use Glodvaka\Api\Http\Controller\PatreonController;
use Glodvaka\Api\Http\Controller\WhoAmIController;
use Glodvaka\Api\Middleware\AuthorizationMiddleware;
use Psr\Container\ContainerInterface;
use Slim\App;
use Slim\Routing\RouteCollectorProxy;

final class Routes
{
  /**
   * @param App<ContainerInterface> $app
   */
  public static function register(App $app): void
  {
    $app->group(
      '/v1',
      static function (RouteCollectorProxy $routes): void {
        // Public endpoints
        $routes->get('/health', HealthController::class);
        $routes->get('/config', ConfigController::class);
        $routes->get('/patreon/callback', [PatreonController::class, 'callback']);

        // Authenticated endpoints
        $routes->group(
          '',
          static function (RouteCollectorProxy $protected): void {
            $protected->get('/whoami', WhoAmIController::class);

            $protected->get("/save", [GameSaveController::class, 'retrieveSave']);
            $protected->put("/save", [GameSaveController::class, 'updateSave']);
            $protected->post("/save/resolve", [GameSaveController::class, 'overwriteSave']);
            $protected->delete("/save", [GameSaveController::class, 'deleteSave']);

            $protected->get("/backups", [GameSaveBackupController::class, 'retrieveBackups']);
            $protected->get("/backups/{id}", [GameSaveBackupController::class, 'retrieveBackup']);
            $protected->post("/backups/{id}/restore", [GameSaveBackupController::class, 'restoreBackup']);

            $protected->get('/patreon', [PatreonController::class, 'retrieveConnection']);
            $protected->post('/patreon/connect', [PatreonController::class, 'connect']);
            $protected->delete('/patreon', [PatreonController::class, 'disconnect']);
          }
        )->add(AuthorizationMiddleware::class);
      }
    );
  }
}
