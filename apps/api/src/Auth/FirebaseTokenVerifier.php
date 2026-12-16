<?php

declare(strict_types=1);

namespace Glodvaka\Api\Auth;

use Kreait\Firebase\JWT\Error\IdTokenVerificationFailed;
use Kreait\Firebase\JWT\IdTokenVerifier;

final readonly class FirebaseTokenVerifier implements TokenVerifier
{

    public function __construct(
        private IdTokenVerifier $verifier,
    )
    {
    }

    /**
     * @inheritDoc
     */
    public function verify(string $idToken): string
    {
        if ($idToken === '') {
            throw new InvalidTokenException('Firebase ID token cannot be empty');
        }

        try {
            $token = $this->verifier->verifyIdToken($idToken);
        } catch (IdTokenVerificationFailed $exception) {
            throw new InvalidTokenException('Invalid Firebase ID token', 0, $exception);
        }

        $uid = $token->payload()['sub'] ?? null;
        if (!is_string($uid) || $uid === '') {
            throw new InvalidTokenException('Firebase ID token has no valid UID');
        }

        return $uid;
    }
}