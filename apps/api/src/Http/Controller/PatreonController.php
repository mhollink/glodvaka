<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http\Controller;

use Glodvaka\Api\Http\ApiResponse;
use Glodvaka\Api\Patreon\PatreonService;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Slim\Exception\HttpUnauthorizedException;

final readonly class PatreonController
{
  public function __construct(
    private PatreonService $service,
  )
  {
  }

  public function retrieveConnection(
    ServerRequestInterface $request,
    ResponseInterface      $response,
  ): ResponseInterface
  {
    return ApiResponse::json($response, [
      'connected' => $this->service->isConnected($this->userId($request)),
    ])->withHeader('Cache-Control', 'no-store');
  }

  public function connect(
    ServerRequestInterface $request,
    ResponseInterface      $response,
  ): ResponseInterface
  {
    return ApiResponse::json($response, [
      'authorizationUrl' => $this->service->connect($this->userId($request)),
    ])->withHeader('Cache-Control', 'no-store');
  }

  public function callback(
    ServerRequestInterface $request,
    ResponseInterface      $response,
  ): ResponseInterface
  {
    $redirectUrl = $this->service->callback($request->getQueryParams());

    return $response
      ->withStatus(303)
      ->withHeader('Location', $redirectUrl)
      ->withHeader('Cache-Control', 'no-store')
      ->withHeader('Referrer-Policy', 'no-referrer');
  }

  public function disconnect(
    ServerRequestInterface $request,
    ResponseInterface      $response,
  ): ResponseInterface
  {
    $this->service->disconnect($this->userId($request));

    return $response
      ->withStatus(204)
      ->withHeader('Cache-Control', 'no-store');
  }

  private function userId(ServerRequestInterface $request): int
  {
    $userId = $request->getAttribute('user_id');

    if (!is_int($userId) || $userId < 1) {
      throw new HttpUnauthorizedException($request);
    }

    return $userId;
  }
}
