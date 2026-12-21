<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http\Controller;

use Glodvaka\Api\Http\ApiResponse;
use Glodvaka\Api\Http\Request\SaveUpdateRequestParser;
use Glodvaka\Api\Http\Response\GameSaveResponse;
use Glodvaka\Api\Save\GameSaveRecoveryService;
use Glodvaka\Api\Save\GameSaveService;
use Glodvaka\Api\Save\InvalidSaveException;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Slim\Exception\HttpUnauthorizedException;

final readonly class GameSaveController
{
  public function __construct(
    private GameSaveService         $service,
    private SaveUpdateRequestParser $parser,
    private GameSaveRecoveryService $recovery,
  )
  {
  }

  public function retrieveSave(
    ServerRequestInterface $request,
    ResponseInterface      $response,
  ): ResponseInterface
  {
    $userId = $this->userId($request);
    $save = $this->service->retrieve($userId);

    return ApiResponse::json(
      $response,
      GameSaveResponse::full($save),
    )->withHeader('Cache-Control', 'no-store');
  }

  public function updateSave(
    ServerRequestInterface $request,
    ResponseInterface      $response,
  ): ResponseInterface
  {
    $userId = $this->userId($request);
    $update = $this->parser->parse($request);

    $save = $this->service->synchronize($userId, $update);

    return ApiResponse::json(
      $response,
      GameSaveResponse::metadata($save),
      $update->saveId === null ? 201 : 200,
    )->withHeader('Cache-Control', 'no-store');
  }

  public function overwriteSave(
    ServerRequestInterface $request,
    ResponseInterface      $response,
  ): ResponseInterface
  {
    $choice = $request->getQueryParams()['choice'] ?? null;
    if (!is_string($choice)) {
      throw new InvalidSaveException('Conflict resolution choice required.');
    }
    $save = $this->recovery->resolve(
      $this->userId($request), $this->parser->parse($request), $choice,
    );

    return ApiResponse::json($response, GameSaveResponse::full($save))
      ->withHeader('Cache-Control', 'no-store');
  }

  public function deleteSave(
    ServerRequestInterface $request,
    ResponseInterface      $response,
  ): ResponseInterface
  {
    return ApiResponse::json(
      $response,
      ['error' => 'not_implemented'],
      501,
    );
  }

  private function userId(
    ServerRequestInterface $request,
  ): int
  {
    $userId = $request->getAttribute('user_id');

    if (!is_int($userId) || $userId < 1) {
      throw new HttpUnauthorizedException($request);
    }

    return $userId;
  }
}