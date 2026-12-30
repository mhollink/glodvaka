<?php

declare(strict_types=1);

namespace Glodvaka\Api\Middleware;

use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\MiddlewareInterface;
use Psr\Http\Server\RequestHandlerInterface;
use Slim\Psr7\Response;

final readonly class CorsMiddleware implements MiddlewareInterface
{
  private const array ALLOWED_METHODS = [
    'GET',
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
    'OPTIONS',
  ];

  /**
   * @param list<string> $allowedOrigins
   */
  public function __construct(
    private array $allowedOrigins,
  )
  {
  }

  public function process(
    ServerRequestInterface  $request,
    RequestHandlerInterface $handler,
  ): ResponseInterface
  {
    $origin = $request->getHeaderLine('Origin');
    $allowed = in_array($origin, $this->allowedOrigins, true);

    $isPreflight = $request->getMethod() === 'OPTIONS' && $request->hasHeader('Access-Control-Request-Method');

    if ($isPreflight) {
      return $this->handlePreflight($request, $origin, $allowed);
    }

    $response = $handler->handle($request);
    $vary = $response->getHeaderLine('Vary');
    $response = $response->withHeader('Vary', $vary === '' ? 'Origin' : "$vary, Origin");

    if (!$allowed) return $response;

    $response = $response->withHeader('Access-Control-Allow-Origin', $origin);

    return $this->allowCredentials($request, $response, $request->getMethod());
  }

  private function handlePreflight(
    ServerRequestInterface $request,
    string                 $origin,
    bool                   $allowed,
  ): ResponseInterface
  {
    if (!$allowed) {
      return (new Response(403))
        ->withHeader('Vary', 'Origin');
    }

    $method = strtoupper($request->getHeaderLine('Access-Control-Request-Method'));

    if (!in_array($method, self::ALLOWED_METHODS, true)) {
      return (new Response(405))->withHeader(
        'Vary',
        'Origin, Access-Control-Request-Method',
      );
    }

    $response = (new Response(204))
      ->withHeader('Access-Control-Allow-Origin', $origin)
      ->withHeader(
        'Access-Control-Allow-Methods',
        implode(', ', self::ALLOWED_METHODS),
      )
      ->withHeader(
        'Access-Control-Allow-Headers',
        'Authorization, Content-Type',
      )
      ->withHeader('Access-Control-Max-Age', '600')
      ->withHeader(
        'Vary',
        'Origin, Access-Control-Request-Method, Access-Control-Request-Headers',
      );

    return $this->allowCredentials($request, $response, $method);
  }

  private function allowCredentials(
    ServerRequestInterface $request,
    ResponseInterface $response,
    string $method,
  ): ResponseInterface
  {
    // Only the authenticated authorization start needs to set a browser cookie.
    return $method === 'POST' && $request->getUri()->getPath() === '/v1/patreon/connect'
      ? $response->withHeader('Access-Control-Allow-Credentials', 'true')
      : $response;
  }
}