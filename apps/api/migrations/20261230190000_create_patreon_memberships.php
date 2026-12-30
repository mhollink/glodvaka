<?php

declare(strict_types=1);

use Phinx\Migration\AbstractMigration;

final class CreatePatreonMemberships extends AbstractMigration
{
    public function up(): void
    {
        $this->execute(<<<SQL
            CREATE TABLE patreon_memberships (
                campaign_id VARCHAR(255) COLLATE utf8mb4_bin NOT NULL,
                patreon_user_id VARCHAR(255) COLLATE utf8mb4_bin NOT NULL,
                patreon_member_id VARCHAR(255) COLLATE utf8mb4_bin NOT NULL,
                patron_status VARCHAR(64) NULL,
                entitled_tier_ids JSON NOT NULL,
                verified_at DATETIME(3) NOT NULL,
                PRIMARY KEY (campaign_id, patreon_user_id),
                UNIQUE KEY uq_patreon_campaign_member (campaign_id, patreon_member_id)
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci
            SQL);

        $this->execute(<<<SQL
            CREATE TABLE patreon_membership_sync (
                campaign_id VARCHAR(255) COLLATE utf8mb4_bin NOT NULL,
                snapshot_verified_at DATETIME(3) NOT NULL,
                PRIMARY KEY (campaign_id)
            ) ENGINE=InnoDB
              DEFAULT CHARSET=utf8mb4
              COLLATE=utf8mb4_unicode_ci
            SQL);
    }

    public function down(): void
    {
        $this->execute('DROP TABLE patreon_membership_sync');
        $this->execute('DROP TABLE patreon_memberships');
    }
}
