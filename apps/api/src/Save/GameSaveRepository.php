<?php

declare(strict_types=1);

namespace Glodvaka\Api\Save;

use PDO;

final readonly class GameSaveRepository
{
    public function __construct(
        private PDO $pdo,
    ) {
    }

    public function findByUserId(int $userId): ?GameSave
    {
        $statement = $this->pdo->prepare('
            SELECT * FROM game_saves
            WHERE user_id = :user_id
        ');

        $statement->execute(['user_id' => $userId]);
        $row = $statement->fetch(PDO::FETCH_ASSOC);

        return $row === false
            ? null
            : $this->map($row);
    }

    public function create(
        int $userId,
        SaveUpdate $update,
    ): void {
        $statement = $this->pdo->prepare('
            INSERT INTO game_saves ( user_id, save_data, schema_version, device_id, device_name)
            VALUES (:user_id, :save_data, :schema_version, :device_id, :device_name)
        ');

        $statement->execute([
            'user_id' => $userId,
            'save_data' => $update->saveData,
            'schema_version' => $update->schemaVersion,
            'device_id' => $update->deviceId,
            'device_name' => $update->deviceName,
        ]);
    }

    public function update(
        int $userId,
        SaveUpdate $update,
    ): bool {
        $statement = $this->pdo->prepare('
            UPDATE game_saves
            SET save_data = :save_data,
                schema_version = :schema_version,
                device_id = :device_id,
                device_name = :device_name,
                revision = revision + 1,
                updated_at = UTC_TIMESTAMP(3)
            WHERE user_id = :user_id
              AND id = :save_id
              AND revision = :base_revision
        ');

        $statement->execute([
            'user_id' => $userId,
            'save_id' => $update->saveId,
            'base_revision' => $update->baseRevision,
            'save_data' => $update->saveData,
            'schema_version' => $update->schemaVersion,
            'device_id' => $update->deviceId,
            'device_name' => $update->deviceName,
        ]);

        return $statement->rowCount() === 1;
    }

    /**
     * @param array<string, mixed> $row
     */
    private function map(array $row): GameSave
    {
        return new GameSave(
            id: (int) $row['id'],
            userId: (int) $row['user_id'],
            revision: (int) $row['revision'],
            saveData: (string) $row['save_data'],
            schemaVersion: (int) $row['schema_version'],
            deviceId: (string) $row['device_id'],
            deviceName: $row['device_name'] === null
                ? null
                : (string) $row['device_name'],
            createdAt: (string) $row['created_at'],
            updatedAt: (string) $row['updated_at'],
        );
    }
}