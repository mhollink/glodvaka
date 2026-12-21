<?php

declare(strict_types=1);

namespace Glodvaka\Api\Save;

use Glodvaka\Api\Database\TransactionManager;

final readonly class GameSaveRecoveryService
{
  public function __construct(
    private GameSaveRepository $saves,
    private GameSaveBackupRepository $backups,
    private TransactionManager $transactions,
  )
  {
  }

  /** @return list<GameSaveBackup> */
  public function list(int $userId, ?int $beforeId = null): array
  {
    return $this->backups->listByUserId($userId, $beforeId);
  }

  public function retrieve(int $userId, int $id): GameSaveBackup
  {
    return $this->backups->findByUserId($userId, $id)
      ?? throw new BackupNotFoundException();
  }

  public function resolve(int $userId, SaveUpdate $local, string $choice): GameSave
  {
    if (!in_array($choice, ['local', 'cloud'], true)) {
      throw new InvalidSaveException('Invalid conflict resolution choice.');
    }

    return $this->transactions->execute(function () use ($userId, $local, $choice): GameSave {
      $current = $this->lockExpected($userId, $local);

      if ($choice === 'local') {
        $this->backups->backupCloud($current, 'conflict_cloud');
        $selected = $local;
      } else {
        $this->backups->backupLocal($current, $local, 'conflict_local');
        $selected = new SaveUpdate(
          $current->id, $current->revision, $current->saveData,
          $current->schemaVersion, $current->deviceId, $current->deviceName,
        );
      }

      return $this->update($userId, $selected);
    });
  }

  public function restore(int $userId, int $backupId, SaveUpdate $local): GameSave
  {
    return $this->transactions->execute(function () use ($userId, $backupId, $local): GameSave {
      $current = $this->lockExpected($userId, $local);
      $backup = $this->retrieve($userId, $backupId);
      if ($backup->gameSaveId !== $current->id || $backup->saveData === null) {
        throw new BackupNotFoundException();
      }

      $this->backups->backupCloud($current, 'restore_cloud');
      // Unsynchronized local progress must also survive restoration.
      if ($local->saveData !== $current->saveData) {
        $this->backups->backupLocal($current, $local, 'restore_local');
      }

      return $this->update($userId, new SaveUpdate(
        $current->id, $current->revision, $backup->saveData,
        $backup->schemaVersion, $backup->deviceId ?? $local->deviceId,
        $backup->deviceName,
      ));
    });
  }

  private function lockExpected(int $userId, SaveUpdate $local): GameSave
  {
    if ($local->saveId === null || $local->baseRevision === null) {
      throw new InvalidSaveException('Expected save ID and revision required.');
    }

    $current = $this->saves->findByUserId($userId, true);
    if ($current === null || $current->id !== $local->saveId ||
      $current->revision !== $local->baseRevision) {
      throw new SaveConflictException($current?->id, $current?->revision);
    }
    return $current;
  }

  private function update(int $userId, SaveUpdate $selected): GameSave
  {
    if (!$this->saves->update($userId, $selected)) {
      $current = $this->saves->findByUserId($userId, true);
      throw new SaveConflictException($current?->id, $current?->revision);
    }
    return $this->saves->findByUserId($userId, true)
      ?? throw new SaveNotFoundException();
  }
}
