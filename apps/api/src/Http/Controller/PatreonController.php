<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http\Controller;

use Glodvaka\Api\Http\ApiResponse;
use Glodvaka\Api\Patreon\PatreonOAuthState;
use Glodvaka\Api\Patreon\PatreonService;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Slim\Exception\HttpUnauthorizedException;

final readonly class PatreonController
{
  private const string BROWSER_COOKIE = '__Host-glodvaka-patreon';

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
    $authorization = $this->service->connect($this->userId($request));

    return ApiResponse::json($response, [
      'authorizationUrl' => $authorization->authorizationUrl,
    ])->withHeader('Cache-Control', 'no-store')
      ->withAddedHeader('Set-Cookie', $this->cookie(
        $authorization->browserToken,
        PatreonOAuthState::LIFETIME_SECONDS,
      ));
  }

  public function callback(
    ServerRequestInterface $request,
    ResponseInterface      $response,
  ): ResponseInterface
  {
    $result = $this->service->callback(
      $request->getQueryParams(),
      $request->getCookieParams()[self::BROWSER_COOKIE] ?? null,
    );

    $response = $response
      ->withStatus(303)
      ->withHeader('Location', $result->redirectUrl)
      ->withHeader('Cache-Control', 'no-store')
      ->withHeader('Referrer-Policy', 'no-referrer');

    return $result->clearCookie
      ? $response->withAddedHeader('Set-Cookie', $this->cookie('', 0))
      : $response;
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

  private function cookie(string $value, int $maxAge): string
  {
    return self::BROWSER_COOKIE . '=' . $value . '; Max-Age=' . $maxAge . '; Path=/; Secure; HttpOnly; SameSite=Lax';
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
