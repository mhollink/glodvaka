<?php

declare(strict_types=1);

use Phinx\Migration\AbstractMigration;

final class CreateMembershipGrants extends AbstractMigration
{
  public function up(): void
  {
    $this->execute(<<<SQL
            CREATE TABLE membership_grants (
                user_id BIGINT UNSIGNED NOT NULL,
                granted_at DATETIME(3) NOT NULL
                    DEFAULT CURRENT_TIMESTAMP(3),
                expires_at DATETIME(3) DEFAULT NULL,
                reason VARCHAR(255) DEFAULT NULL,

                PRIMARY KEY (user_id),

                CONSTRAINT fk_membership_grants_user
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
    $this->execute('DROP TABLE membership_grants');
  }
}