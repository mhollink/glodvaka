<?php

declare(strict_types=1);

namespace Glodvaka\Api\Middleware;

use Glodvaka\Api\Auth\InvalidTokenException;
use Glodvaka\Api\Auth\TokenVerifier;
use JsonException;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface;
use Slim\Psr7\Response;

final readonly class AuthorizationMiddleware implements MiddlewareInterface
{
    public function __construct(
        private TokenVerifier $tokenVerifier,
    )
    {
    }

    /**
     * @throws JsonException
     */
    public function process(
        ServerRequestInterface $request,
        RequestHandlerInterface $handler,
    ): ResponseInterface {
        $authorization = $request->getHeaderLine('Authorization');

        if (!preg_match('/^Bearer (\S+)$/i', $authorization, $matches)) {
            return $this->error(401, 'unauthorized');
        }

        try {
            $uid = $this->tokenVerifier->verify($matches[1]);
        } catch (InvalidTokenException) {
            return $this->error(401, 'invalid_token');
        }

        return $handler->handle(
            $request->withAttribute("user_id", $uid),
        );
    }

    /**
     * @throws JsonException
     */
    private function error(
        int $status,
        string $code,
    ): ResponseInterface {
        $response = new Response($status);

        $response->getBody()->write(
            json_encode(['error' => $code], JSON_THROW_ON_ERROR),
        );

        if ($status === 401) {
            $response = $response->withHeader('WWW-Authenticate', 'Bearer');
        }

        return $response->withHeader('Content-Type', 'application/json');
    }
}