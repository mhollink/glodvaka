<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http\Controller;

use Glodvaka\Api\Http\ApiResponse;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;

class GameSaveController
{

    public function retrieveSave(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ["error" => "not implemented"], 500);
    }

    public function updateSave(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ["error" => "not implemented"], 500);
    }

    public function overwriteSave(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ["error" => "not implemented"], 500);
    }

    public function deleteSave(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
    {
        return ApiResponse::json($response, ["error" => "not implemented"], 500);
    }
}