<?php

declare(strict_types=1);

use Phinx\Migration\AbstractMigration;

final class CreatePatreonConnections extends AbstractMigration
{
    public function up(): void
    {
        $this->execute(<<<SQL
            CREATE TABLE patreon_connections (
                user_id BIGINT UNSIGNED NOT NULL,
                patreon_user_id VARCHAR(255)
                    COLLATE utf8mb4_bin NOT NULL,
                connected_at DATETIME(3) NOT NULL
                    DEFAULT CURRENT_TIMESTAMP(3),

                PRIMARY KEY (user_id),

                UNIQUE KEY uq_patreon_connections_patreon_user (
                    patreon_user_id
                ),

                CONSTRAINT fk_patreon_connections_user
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
        $this->execute('DROP TABLE patreon_connections');
    }
}
