<?php

declare(strict_types=1);

namespace Glodvaka\Api\Save;

use Glodvaka\Api\Database\TransactionManager;
use PDOException;

final readonly class GameSaveService
{
    public function __construct(
        private GameSaveRepository $repository,
        private TransactionManager $transactions,
    ) {
    }

    public function retrieve(int $userId): GameSave
    {
        return $this->repository->findByUserId($userId)
            ?? throw new SaveNotFoundException();
    }

    public function synchronize(
        int $userId,
        SaveUpdate $update,
    ): GameSave {
        if (($update->saveId === null) !== ($update->baseRevision === null)) {
            throw new InvalidSaveException('Save ID and base revision must be provided together.');
        }

        try {
            return $this->transactions->execute(
                function () use ($userId, $update): GameSave {
                    if ($update->saveId === null) {
                        $this->repository->create($userId, $update);
                    }
                    elseif (!$this->repository->update($userId, $update)) {
                        throw $this->conflict($userId);
                    }

                    return $this->retrieve($userId);
                }
            );
        } catch (PDOException $exception) {
            if ($update->saveId !== null || ($exception->errorInfo[1] ?? null) !== 1062) {
                throw $exception;
            }

            throw $this->conflict($userId);
        }
    }

    private function conflict(int $userId): SaveConflictException
    {
        $current = $this->repository->findByUserId($userId);

        return new SaveConflictException(
            currentSaveId: $current?->id,
            currentRevision: $current?->revision,
        );
    }
}