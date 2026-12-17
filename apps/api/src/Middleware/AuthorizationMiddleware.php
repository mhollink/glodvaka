<?php

declare(strict_types=1);

namespace Glodvaka\Api\Middleware;

use Glodvaka\Api\Auth\InvalidTokenException;
use Glodvaka\Api\Auth\TokenVerifier;
use Glodvaka\Api\Config\ApplicationConfig;
use Glodvaka\Api\User\UserService;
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
        private UserService $userService,
        private ApplicationConfig $config,
    ) {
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

        $user = $this->userService->resolve(
            provider: 'firebase:' . $this->config->firebaseProjectId,
            providerUid: $uid,
        );

        return $handler->handle(
            $request->withAttribute('user_id', $user->id),
        );
    }}