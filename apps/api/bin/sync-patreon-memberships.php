<?php

declare(strict_types=1);

use DI\ContainerBuilder;
use Dotenv\Dotenv;
use Glodvaka\Api\Config\Dependencies;
use Glodvaka\Api\Patreon\PatreonException;
use Glodvaka\Api\Patreon\PatreonMembershipSynchronizer;

if (PHP_SAPI !== 'cli') {
  http_response_code(404);
  exit(1);
}

require dirname(__DIR__) . '/vendor/autoload.php';

try {
  Dotenv::createImmutable(dirname(__DIR__))->safeLoad();

  $builder = new ContainerBuilder();
  $builder->addDefinitions(Dependencies::definitions());
  $synchronizer = $builder->build()->get(PatreonMembershipSynchronizer::class);
  $count = $synchronizer->synchronize();

  fwrite(STDOUT, "Patreon membership snapshot synchronized: {$count} members.\n");
} catch (PatreonException $exception) {
  // Exception codes are controlled by the API, never provider response bodies.
  fwrite(STDERR, 'Patreon membership synchronization failed: ' . $exception->error . "\n");
  exit(1);
} catch (Throwable) {
  fwrite(STDERR, "Patreon membership synchronization failed. Check server configuration and database availability.\n");
  exit(1);
}
