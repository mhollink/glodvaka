<?php

declare(strict_types=1);

// Opt-in smoke test using only session-local temporary tables.
require __DIR__ . '/../../vendor/autoload.php';

use Glodvaka\Api\Database\TransactionManager;
use Glodvaka\Api\Save\BackupNotFoundException;
use Glodvaka\Api\Save\GameSaveBackupRepository;
use Glodvaka\Api\Save\GameSaveRecoveryService;
use Glodvaka\Api\Save\GameSaveRepository;
use Glodvaka\Api\Save\SaveConflictException;
use Glodvaka\Api\Save\SaveUpdate;

$dsn = getenv('GLODVAKA_TEST_DB_DSN');
if ($dsn === false || !str_starts_with($dsn, 'mysql:')) {
  throw new RuntimeException('Set GLODVAKA_TEST_DB_DSN to a dedicated MariaDB test database.');
}

$pdo = new PDO($dsn, getenv('GLODVAKA_TEST_DB_USER') ?: '',
  getenv('GLODVAKA_TEST_DB_PASSWORD') ?: '', [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);

$pdo->exec('CREATE TEMPORARY TABLE game_saves (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL UNIQUE,
  revision BIGINT UNSIGNED NOT NULL DEFAULT 1,
  save_data JSON NOT NULL,
  schema_version INT NOT NULL,
  device_id VARCHAR(128) NOT NULL,
  device_name VARCHAR(128),
  created_at DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  updated_at DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB');
$pdo->exec('CREATE TEMPORARY TABLE game_save_backups (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  game_save_id BIGINT UNSIGNED NOT NULL,
  revision BIGINT UNSIGNED,
  save_data JSON NOT NULL,
  schema_version INT NOT NULL,
  device_id VARCHAR(128),
  device_name VARCHAR(128),
  reason VARCHAR(32) NOT NULL,
  created_at DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB');

$saves = new GameSaveRepository($pdo);
$service = new GameSaveRecoveryService(
  $saves, new GameSaveBackupRepository($pdo), new TransactionManager($pdo),
);

function ensure(bool $condition, string $message): void
{
  if (!$condition) {
    throw new RuntimeException($message);
  }
}

function snapshot(?int $id, ?int $revision, string $name): SaveUpdate
{
  return new SaveUpdate(
    $id, $revision, json_encode(['schemaVersion' => 1, 'name' => $name], JSON_THROW_ON_ERROR),
    1, 'test-device', $name,
  );
}

$saves->create(1, snapshot(null, null, 'cloud'));
$initial = $saves->findByUserId(1) ?? throw new RuntimeException('Missing save');
$local = snapshot($initial->id, $initial->revision, 'local');
$result = $service->resolve(1, $local, 'cloud');
ensure($result->revision === 2, 'Resolution did not increment revision');
ensure($result->saveData === $initial->saveData, 'Cloud choice changed progression');

$items = $service->list(1);
ensure(count($items) === 1 && $items[0]->reason === 'conflict_local', 'Local backup missing');
$backupId = $items[0]->id;
try {
  $service->retrieve(2, $backupId);
  throw new RuntimeException('Cross-account backup read was allowed');
} catch (BackupNotFoundException) {
}

try {
  $service->resolve(1, $local, 'local');
  throw new RuntimeException('Stale revision was accepted');
} catch (SaveConflictException) {
  ensure(count($service->list(1)) === 1, 'Stale request created a backup');
}

$restored = $service->restore(1, $backupId, snapshot($initial->id, 2, 'independent'));
ensure($restored->revision === 3, 'Restore did not increment revision');
ensure(json_decode($restored->saveData, true)['name'] === 'local', 'Backup restoration failed');
ensure(count($service->list(1)) === 3, 'Active cloud or independent local backup missing');

$chosen = $service->resolve(1, snapshot($initial->id, 3, 'new-local'), 'local');
ensure($chosen->revision === 4, 'Local resolution did not increment revision');
ensure(json_decode($chosen->saveData, true)['name'] === 'new-local', 'Local choice failed');
ensure(count($service->list(1)) === 4, 'Cloud backup missing');

echo "Recovery smoke test passed.\n";
