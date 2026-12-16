<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http;

use JsonException;
use Psr\Http\Message\ResponseInterface;
use Throwable;

final class ApiResponse
{
    /**
     * @throws JsonException
     */
    public static function json(ResponseInterface $response, mixed $value, int $status = 200): ResponseInterface
    {
        $response->getBody()->write(json_encode($value, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
        return $response->withStatus($status)->withHeader('Content-Type', 'application/json');
    }

//    public static function expectedError(ResponseInterface $response, Throwable $error): ResponseInterface
//    {
//        return match (true) {
////            $error instanceof CustomException => self::json($response, ['error' => 'detailed error message'], 500),
//
//            default => throw $error,
//        };
//    }
}