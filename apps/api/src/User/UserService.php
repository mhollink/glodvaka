<?php

declare(strict_types=1);

namespace Glodvaka\Api\User;

use Glodvaka\Api\Database\TransactionManager;
use PDOException;

final readonly class UserService
{
    public function __construct(
        private UserRepository $users,
        private UserIdentityRepository $identities,
        private TransactionManager $transactions,
    ) {
    }

    public function resolve(
        string $provider,
        string $providerUid,
    ): User {
        $identity = $this->identities->find(
            $provider,
            $providerUid,
        );

        if ($identity !== null) {
            return new User($identity->userId);
        }

        try {
            return $this->transactions->execute(
                function () use ($provider, $providerUid): User {
                    $user = $this->users->create();

                    $this->identities->create(
                        new UserIdentity(
                            userId: $user->id,
                            provider: $provider,
                            providerUid: $providerUid,
                        ),
                    );

                    return $user;
                },
            );
        } catch (PDOException $exception) {
            // Another request may have provisioned this identity.
            if (($exception->errorInfo[1] ?? null) !== 1062) {
                throw $exception;
            }

            $identity = $this->identities->find(
                $provider,
                $providerUid,
            );

            if ($identity === null) {
                throw $exception;
            }

            return new User($identity->userId);
        }
    }
}