<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http\Controller;

use Glodvaka\Api\Http\ApiResponse;
use Glodvaka\Api\Http\Request\SaveUpdateRequestParser;
use Glodvaka\Api\Http\Response\GameSaveBackupResponse;
use Glodvaka\Api\Http\Response\GameSaveResponse;
use Glodvaka\Api\Save\GameSaveRecoveryService;
use Glodvaka\Api\Save\InvalidSaveException;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Slim\Exception\HttpUnauthorizedException;

final readonly class GameSaveBackupController
{
  public function __construct(
    private GameSaveRecoveryService $service,
    private SaveUpdateRequestParser $parser,
  )
  {
  }

  public function retrieveBackups(ServerRequestInterface $request, ResponseInterface $response): ResponseInterface
  {
    $before = $request->getQueryParams()['beforeId'] ?? null;
    $backups = $this->service->list(
      $this->userId($request), $before === null ? null : $this->positiveId($before),
    );

    return ApiResponse::json($response, array_map(GameSaveBackupResponse::metadata(...), $backups))
      ->withHeader('Cache-Control', 'no-store');
  }

  public function retrieveBackup(ServerRequestInterface $request, ResponseInterface $response, string $id): ResponseInterface
  {
    $backup = $this->service->retrieve($this->userId($request), $this->positiveId($id));

    return ApiResponse::json($response, GameSaveBackupResponse::full($backup))
      ->withHeader('Cache-Control', 'no-store');
  }

  public function restoreBackup(ServerRequestInterface $request, ResponseInterface $response, string $id): ResponseInterface
  {
    $save = $this->service->restore(
      $this->userId($request), $this->positiveId($id), $this->parser->parse($request),
    );

    return ApiResponse::json($response, GameSaveResponse::full($save))
      ->withHeader('Cache-Control', 'no-store');
  }

  private function positiveId(mixed $value): int
  {
    $id = is_string($value) ? filter_var($value, FILTER_VALIDATE_INT) : false;
    if ($id === false || $id < 1) {
      throw new InvalidSaveException('Invalid backup ID.');
    }
    return $id;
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
