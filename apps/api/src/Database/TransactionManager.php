<?php

declare(strict_types=1);

namespace Glodvaka\Api\Database;

use PDO;
use Throwable;

final readonly class TransactionManager
{
    public function __construct(
        private PDO $pdo,
    ) {
    }

    /**
     * Executes the given operation within a database transaction.
     *
     * @template T
     * @param callable(): T $operation
     * @return T
     * @throws Throwable
     */
    public function execute(callable $operation): mixed
    {
        $this->pdo->beginTransaction();

        try {
            $result = $operation();

            $this->pdo->commit();

            return $result;
        } catch (Throwable $exception) {
            if ($this->pdo->inTransaction()) {
                $this->pdo->rollBack();
            }

            throw $exception;
        }
    }
}