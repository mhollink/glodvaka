<?php

declare(strict_types=1);

use Phinx\Migration\AbstractMigration;

final class CreateGameSaveBackups extends AbstractMigration
{
    public function up(): void
    {
        $this->execute(<<<SQL
            CREATE TABLE game_save_backups (
                id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
                game_save_id BIGINT UNSIGNED NOT NULL,
                revision BIGINT UNSIGNED DEFAULT NULL,
                save_data JSON NOT NULL,
                schema_version INT UNSIGNED NOT NULL,
                device_id VARCHAR(128) DEFAULT NULL,
                device_name VARCHAR(128) DEFAULT NULL,
                reason VARCHAR(32) NOT NULL,
                created_at DATETIME(3) NOT NULL
                    DEFAULT CURRENT_TIMESTAMP(3),

                PRIMARY KEY (id),

                INDEX idx_game_save_backups_save_created (
                    game_save_id,
                    created_at
                ),

                INDEX idx_game_save_backups_created (
                    created_at
                ),

                CONSTRAINT fk_game_save_backups_save
                    FOREIGN KEY (game_save_id)
                    REFERENCES game_saves (id)
                    ON DELETE CASCADE
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci
            SQL);
    }

    public function down(): void
    {
        $this->execute('DROP TABLE game_save_backups');
    }
}