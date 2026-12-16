<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http\Controller;

use Glodvaka\Api\Http\ApiResponse;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

class GameSaveBackupController
{

    public function retrieveBackups(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ["error" => "not implemented"], 500);
    }

    public function restoreBackup(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ["error" => "not implemented"], 500);
    }
}