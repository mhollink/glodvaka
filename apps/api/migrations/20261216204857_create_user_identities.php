<?php

declare(strict_types=1);

use Phinx\Migration\AbstractMigration;

final class CreateUserIdentities extends AbstractMigration
{
    public function up(): void
    {
        $this->execute(<<<SQL
            CREATE TABLE user_identities (
                id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
                user_id BIGINT UNSIGNED NOT NULL,
                provider VARCHAR(64)
                    COLLATE utf8mb4_bin NOT NULL,
                provider_uid VARCHAR(255)
                    COLLATE utf8mb4_bin NOT NULL,
                created_at DATETIME(3) NOT NULL
                    DEFAULT CURRENT_TIMESTAMP(3),

                PRIMARY KEY (id),

                UNIQUE KEY uq_user_identities_provider (
                    provider,
                    provider_uid
                ),

                INDEX idx_user_identities_user (
                    user_id
                ),

                CONSTRAINT fk_user_identities_user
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
        $this->execute('DROP TABLE user_identities');
    }
}