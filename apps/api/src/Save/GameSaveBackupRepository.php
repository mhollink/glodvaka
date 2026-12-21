<?php

declare(strict_types=1);

namespace Glodvaka\Api\Save;

use PDO;

final readonly class GameSaveBackupRepository
{
  public function __construct(private PDO $pdo)
  {
  }

  public function backupCloud(GameSave $save, string $reason): void
  {
    $this->insert(
      $save->id, $save->revision, $save->saveData, $save->schemaVersion,
      $save->deviceId, $save->deviceName, $reason,
    );
  }

  public function backupLocal(GameSave $save, SaveUpdate $local, string $reason): void
  {
    $this->insert(
      $save->id, null, $local->saveData, $local->schemaVersion,
      $local->deviceId, $local->deviceName, $reason,
    );
  }

  private function insert(
    int $gameSaveId, ?int $revision, string $data, int $schemaVersion,
    ?string $deviceId, ?string $deviceName, string $reason,
  ): void
  {
    $statement = $this->pdo->prepare('
      INSERT INTO game_save_backups
        (game_save_id, revision, save_data, schema_version, device_id, device_name, reason)
      VALUES (:save_id, :revision, :data, :schema, :device_id, :device_name, :reason)
    ');
    $statement->execute([
      'save_id' => $gameSaveId,
      'revision' => $revision,
      'data' => $data,
      'schema' => $schemaVersion,
      'device_id' => $deviceId,
      'device_name' => $deviceName,
      'reason' => $reason,
    ]);
  }

  /** @return list<GameSaveBackup> */
  public function listByUserId(int $userId, ?int $beforeId = null): array
  {
    $statement = $this->pdo->prepare('
      SELECT b.id, b.game_save_id, b.revision, b.schema_version,
             b.device_id, b.device_name, b.reason, b.created_at
      FROM game_save_backups b
      INNER JOIN game_saves s ON s.id = b.game_save_id
      WHERE s.user_id = :user_id' .
      ($beforeId === null ? '' : ' AND b.id < :before_id') .
      ' ORDER BY b.id DESC LIMIT 50');
    $parameters = ['user_id' => $userId];
    if ($beforeId !== null) {
      $parameters['before_id'] = $beforeId;
    }
    $statement->execute($parameters);

    $result = [];
    while (($row = $statement->fetch(PDO::FETCH_ASSOC)) !== false) {
      $result[] = $this->map($row);
    }
    return $result;
  }

  public function findByUserId(int $userId, int $id): ?GameSaveBackup
  {
    $statement = $this->pdo->prepare('
      SELECT b.* FROM game_save_backups b
      INNER JOIN game_saves s ON s.id = b.game_save_id
      WHERE s.user_id = :user_id AND b.id = :id
    ');
    $statement->execute(['user_id' => $userId, 'id' => $id]);
    $row = $statement->fetch(PDO::FETCH_ASSOC);
    return $row === false ? null : $this->map($row);
  }

  /** @param array<string, mixed> $row */
  private function map(array $row): GameSaveBackup
  {
    return new GameSaveBackup(
      id: (int)$row['id'],
      gameSaveId: (int)$row['game_save_id'],
      revision: $row['revision'] === null ? null : (int)$row['revision'],
      saveData: isset($row['save_data']) ? (string)$row['save_data'] : null,
      schemaVersion: (int)$row['schema_version'],
      deviceId: $row['device_id'] === null ? null : (string)$row['device_id'],
      deviceName: $row['device_name'] === null ? null : (string)$row['device_name'],
      reason: (string)$row['reason'],
      createdAt: (string)$row['created_at'],
    );
  }
}
