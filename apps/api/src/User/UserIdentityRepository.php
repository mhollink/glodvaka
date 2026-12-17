<?php

declare(strict_types=1);

namespace Glodvaka\Api\User;

use PDO;

final readonly class UserIdentityRepository
{
    public function __construct(
        private PDO $pdo,
    ) {
    }

    public function find(
        string $provider,
        string $providerUid,
    ): ?UserIdentity {
        $statement = $this->pdo->prepare('
            SELECT user_id, provider, provider_uid
            FROM user_identities
            WHERE provider = :provider
              AND provider_uid = :provider_uid
        ');

        $statement->execute([
            'provider' => $provider,
            'provider_uid' => $providerUid,
        ]);

        $row = $statement->fetch(PDO::FETCH_ASSOC);

        return $row === false
            ? null
            : new UserIdentity(
                userId: (int) $row['user_id'],
                provider: (string) $row['provider'],
                providerUid: (string) $row['provider_uid'],
            );
    }

    public function create(UserIdentity $identity): void
    {
        $statement = $this->pdo->prepare('
            INSERT INTO user_identities (user_id, provider, provider_uid) 
            VALUES (:user_id, :provider, :provider_uid)
        ');

        $statement->execute([
            'user_id' => $identity->userId,
            'provider' => $identity->provider,
            'provider_uid' => $identity->providerUid,
        ]);
    }
}