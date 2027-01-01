<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http;

use Glodvaka\Api\Auth\InvalidTokenException;
use Glodvaka\Api\Patreon\PatreonException;
use Glodvaka\Api\Save\BackupNotFoundException;
use Glodvaka\Api\Save\InvalidSaveException;
use Glodvaka\Api\Save\SaveConflictException;
use Glodvaka\Api\Save\SaveNotFoundException;
use Psr\Http\Message\ResponseFactoryInterface;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Slim\Exception\HttpException;
use Throwable;

final readonly class ApiErrorHandler
{
  public function __construct(
    private ResponseFactoryInterface $responseFactory,
  )
  {
  }

  public function __invoke(
    ServerRequestInterface $request,
    Throwable              $exception,
    bool                   $displayErrorDetails,
    bool                   $logErrors,
    bool                   $logErrorDetails,
  ): ResponseInterface
  {
    $path = $request->getUri()->getPath();
    $sensitiveAccountRequest = $path === '/v1/whoami' ||
      $path === '/v1/patreon' || str_starts_with($path, '/v1/patreon/');

    [$status, $code] = match (true) {
      $exception instanceof InvalidTokenException => [401, 'invalid_token'],
      $exception instanceof PatreonException => [$exception->status, $exception->error],

      $exception instanceof BackupNotFoundException => [404, 'backup_not_found'],
      $exception instanceof SaveNotFoundException => [404, 'save_not_found'],
      $exception instanceof SaveConflictException => [409, 'save_conflict'],
      $exception instanceof InvalidSaveException => [400, 'invalid_save'],

      $exception instanceof HttpException => [
        $exception->getCode(),
        match ($exception->getCode()) {
          400 => 'bad_request',
          401 => 'unauthorized',
          403 => 'forbidden',
          404 => 'not_found',
          405 => 'method_not_allowed',
          default => 'http_error',
        },
      ],
      default => [500, 'internal_error'],
    };

    if ($logErrors && $status >= 500) {
      error_log(sprintf(
        '%s: %s',
        $exception::class,
        $logErrorDetails && !$sensitiveAccountRequest
          ? $exception->getMessage()
          : 'Unexpected API error',
      ));
    }

    $body = ['error' => $code];

    if ($exception instanceof SaveConflictException) {
      $body['currentSaveId'] = $exception->currentSaveId;
      $body['currentRevision'] = $exception->currentRevision;
    }

    if ($displayErrorDetails && !$sensitiveAccountRequest) {
      $body['message'] = $exception->getMessage();

      $previous = $exception->getPrevious();
      if ($previous !== null) {
        $body['cause'] = $previous->getMessage();
      }
    }

    $response = $this->responseFactory->createResponse($status);

    if ($sensitiveAccountRequest) {
      $response = $response
        ->withHeader('Cache-Control', 'no-store')
        ->withHeader('Referrer-Policy', 'no-referrer');
    }

    if ($status === 401) {
      $response = $response->withHeader('WWW-Authenticate', 'Bearer');
    }

    if ($exception instanceof \Slim\Exception\HttpMethodNotAllowedException) {
      $response = $response->withHeader(
        'Allow',
        implode(', ', $exception->getAllowedMethods()),
      );
    }

    return ApiResponse::json($response, $body, $status);
  }
}