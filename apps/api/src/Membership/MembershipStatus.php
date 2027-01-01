<?php

declare(strict_types=1);

namespace Glodvaka\Api\Membership;

enum MembershipStatus: string
{
  case Active = 'active';
  case Inactive = 'inactive';
  case Unverifiable = 'unverifiable';
}
