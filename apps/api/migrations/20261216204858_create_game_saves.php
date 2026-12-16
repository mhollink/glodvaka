<?php

declare(strict_types=1);

use Phinx\Migration\AbstractMigration;

final class CreateGameSaves extends AbstractMigration
{
    public function up(): void
    {
        $this->execute(<<<SQL
            CREATE TABLE game_saves (
                id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
                user_id BIGINT UNSIGNED NOT NULL,
                revision BIGINT UNSIGNED NOT NULL DEFAULT 1,
                save_data JSON NOT NULL,
                schema_version INT UNSIGNED NOT NULL,
                device_id VARCHAR(128) NOT NULL,
                device_name VARCHAR(128) DEFAULT NULL,
                created_at DATETIME(3) NOT NULL
                    DEFAULT CURRENT_TIMESTAMP(3),
                updated_at DATETIME(3) NOT NULL
                    DEFAULT CURRENT_TIMESTAMP(3),

                PRIMARY KEY (id),

                UNIQUE KEY uq_game_saves_user (
                    user_id
                ),

                CONSTRAINT fk_game_saves_user
                    FOREIGN KEY (user_id)
                    REFERENCES users (id)
                    ON DELETE CASCADE
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci
            SQL);
    }

    public function down(): void
    {
        $this->execute('DROP TABLE game_saves');
    }
}