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
use Slim\Exception\HttpUnauthorizedException;
use Slim\Psr7\Response;

final readonly class AuthorizationMiddleware implements MiddlewareInterface
{
    public function __construct(
        private TokenVerifier $tokenVerifier,
    )
    {
    }

    public function process(
        ServerRequestInterface $request,
        RequestHandlerInterface $handler,
    ): ResponseInterface {
        $authorization = $request->getHeaderLine('Authorization');

        if (!preg_match('/^Bearer (\S+)$/i', $authorization, $matches)) {
            throw new HttpUnauthorizedException($request);
        }

        $uid = $this->tokenVerifier->verify($matches[1]);

        return $handler->handle(
            $request->withAttribute('user_id', $uid),
        );
    }
}