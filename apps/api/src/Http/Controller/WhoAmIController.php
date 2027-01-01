<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http\Controller;

use DateTimeInterface;
use Glodvaka\Api\Http\ApiResponse;
use Glodvaka\Api\Membership\MembershipService;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Slim\Exception\HttpUnauthorizedException;

final readonly class WhoAmIController
{
  public function __construct(private MembershipService $membership)
  {
  }

  public function __invoke(
    ServerRequestInterface $request,
    ResponseInterface      $response,
  ): ResponseInterface
  {
    $userId = $request->getAttribute('user_id');
    if (!is_int($userId) || $userId < 1) {
      throw new HttpUnauthorizedException($request);
    }

    $account = $this->membership->retrieve($userId);
    if ($account === null) {
      throw new HttpUnauthorizedException($request);
    }

    return ApiResponse::json($response, [
      'user' => ['id' => $userId],
      'patreon' => ['connected' => $account->patreonConnected],
      'membership' => [
        'status' => $account->status->value,
        'verifiedAt' => $account->verifiedAt?->format(DateTimeInterface::ATOM),
      ],
    ])->withHeader('Cache-Control', 'no-store');
  }
}
