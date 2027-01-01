<?php

declare(strict_types=1);

namespace Glodvaka\Api\Tests\Unit\Membership;

use DateTimeImmutable;
use Glodvaka\Api\Membership\MembershipPolicy;
use Glodvaka\Api\Membership\MembershipSnapshot;
use Glodvaka\Api\Membership\MembershipStatus;
use PHPUnit\Framework\TestCase;

final class MembershipPolicyTest extends TestCase
{
  public function testValidGrantOverridesMissingOrUnavailablePatreon(): void
  {
    $now = new DateTimeImmutable('2027-01-01T10:00:00Z');
    $expires = $now->modify('+1 day');
    foreach ([true, false] as $connected) {
      foreach ([null, $expires] as $expiration) {
        $decision = MembershipPolicy::resolve(
          new MembershipSnapshot($connected, $now->modify('-1 day'), $expiration, null, null),
          [],
          $now,
        );

        self::assertSame(MembershipStatus::Active, $decision->status);
        self::assertSame($connected, $decision->patreonConnected);
        self::assertSame($now, $decision->verifiedAt);
        self::assertSame($expiration, $decision->expiresAt);
      }
    }
  }

  public function testExpiredOrFutureGrantDoesNotOverridePatreonOutcome(): void
  {
    $now = new DateTimeImmutable('2027-01-01T10:00:00Z');
    foreach ([
      [$now->modify('-1 day'), $now],
      [$now->modify('-1 day'), $now->modify('-1 second')],
      [$now->modify('+1 day'), null],
    ] as [$grantedAt, $expiresAt]) {
      $noConnection = MembershipPolicy::resolve(
        new MembershipSnapshot(false, $grantedAt, $expiresAt, null, []),
        ['100', '200'],
        $now,
      );
      self::assertSame(MembershipStatus::Inactive, $noConnection->status);

      $paidMember = MembershipPolicy::resolve(
        new MembershipSnapshot(true, $grantedAt, $expiresAt, $now, ['100']),
        ['100', '200'],
        $now,
      );
      self::assertSame(MembershipStatus::Active, $paidMember->status);
      self::assertNull($paidMember->expiresAt);
    }
  }

  public function testFreshSnapshotDistinguishesEligibleTiersFromOtherMembers(): void
  {
    $now = new DateTimeImmutable('2027-01-01T10:00:00Z');
    $verifiedAt = $now->modify('-15 minutes');

    foreach ([
      [['100'], MembershipStatus::Active],
      [['200'], MembershipStatus::Active],
      [['300', '200'], MembershipStatus::Active],
      [['300'], MembershipStatus::Inactive],
      [[], MembershipStatus::Inactive],
    ] as [$tiers, $expected]) {
      $decision = MembershipPolicy::resolve(
        new MembershipSnapshot(true, null, null, $verifiedAt, $tiers),
        ['100', '200'],
        $now,
      );

      self::assertSame($expected, $decision->status);
      self::assertSame($verifiedAt, $decision->verifiedAt);
    }
  }

  public function testUnverifiableIsNotAnInactiveMembership(): void
  {
    $now = new DateTimeImmutable('2027-01-01T10:00:00Z');
    foreach ([
      [null, ['100'], ['100', '200']],
      [$now->modify('-30 minutes'), ['100'], ['100', '200']],
      [$now->modify('-31 minutes'), [], ['100', '200']],
      [$now->modify('+1 second'), ['100'], ['100', '200']],
      [$now, null, ['100', '200']],
      [$now, ['100'], []],
    ] as [$verifiedAt, $tiers, $eligible]) {
      $decision = MembershipPolicy::resolve(
        new MembershipSnapshot(true, null, null, $verifiedAt, $tiers),
        $eligible,
        $now,
      );
      self::assertSame(MembershipStatus::Unverifiable, $decision->status);
    }
  }

  public function testDisconnectedUserIsInactiveEvenWhenSnapshotIsMissing(): void
  {
    $now = new DateTimeImmutable('2027-01-01T10:00:00Z');
    $decision = MembershipPolicy::resolve(
      new MembershipSnapshot(false, null, null, null, []),
      [],
      $now,
    );

    self::assertSame(MembershipStatus::Inactive, $decision->status);
    self::assertSame($now, $decision->verifiedAt);
  }
}
