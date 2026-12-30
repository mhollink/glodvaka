<?php

declare(strict_types=1);

use Phinx\Migration\AbstractMigration;

final class CreatePatreonOauthStates extends AbstractMigration
{
    public function up(): void
    {
        $this->execute(<<<SQL
            CREATE TABLE patreon_oauth_states (
                state_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
                user_id BIGINT UNSIGNED NOT NULL,
                browser_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
                created_at DATETIME(3) NOT NULL,
                expires_at DATETIME(3) NOT NULL,
                claimed_at DATETIME(3) DEFAULT NULL,

                PRIMARY KEY (state_hash),
                UNIQUE KEY uq_patreon_oauth_states_user (user_id),
                INDEX idx_patreon_oauth_states_expires (expires_at),

                CONSTRAINT fk_patreon_oauth_states_user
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
        $this->execute('DROP TABLE patreon_oauth_states');
    }
}
