<?php

declare(strict_types=1);

namespace Glodvaka\Api\Auth;

interface TokenVerifier
{
    /**
     * Verify a Firebase ID token and return the Firebase UID.
     *
     * @throws InvalidTokenException
     */
    public function verify(string $idToken): string;
}