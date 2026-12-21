<?php

declare(strict_types=1);

namespace Glodvaka\Api\Tests\Unit\Request;

use Glodvaka\Api\Http\Request\SaveUpdateRequestParser;
use Glodvaka\Api\Save\InvalidSaveException;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Psr\Http\Message\ServerRequestInterface;
use Slim\Psr7\Factory\ServerRequestFactory;
use Slim\Psr7\Factory\StreamFactory;

final class SaveUpdateRequestParserTest extends TestCase
{
  public function testParsesInitialSaveAndPreservesJsonObjects(): void
  {
    $request = self::request(json_encode(self::validPayload(), JSON_THROW_ON_ERROR));
    $update = (new SaveUpdateRequestParser())->parse($request);

    self::assertNull($update->saveId);
    self::assertNull($update->baseRevision);
    self::assertSame(1, $update->schemaVersion);
    self::assertSame('android', $update->deviceId);
    self::assertSame('My phone', $update->deviceName);
    self::assertSame('{"schemaVersion":1,"inventory":{},"quests":[]}', $update->saveData);
  }

  public function testParsesRevisionedUpdate(): void
  {
    $payload = array_replace(self::validPayload(), ['saveId' => 42, 'baseRevision' => 7]);
    $update = (new SaveUpdateRequestParser())->parse(
      self::request(json_encode($payload, JSON_THROW_ON_ERROR)),
    );

    self::assertSame(42, $update->saveId);
    self::assertSame(7, $update->baseRevision);
  }

  #[DataProvider('invalidFields')]
  public function testRejectsInvalidFields(array $override): void
  {
    $payload = array_replace(self::validPayload(), $override);

    $this->expectException(InvalidSaveException::class);
    (new SaveUpdateRequestParser())->parse(
      self::request(json_encode($payload, JSON_THROW_ON_ERROR)),
    );
  }

  public static function invalidFields(): iterable
  {
    yield 'missing schema' => [['schemaVersion' => null]];
    yield 'invalid schema' => [['schemaVersion' => 0]];
    yield 'string schema' => [['schemaVersion' => '1']];
    yield 'schema mismatch' => [['save' => ['schemaVersion' => 2]]];
    yield 'missing save' => [['save' => null]];
    yield 'array save' => [['save' => []]];
    yield 'save ID without revision' => [['saveId' => 1]];
    yield 'revision without save ID' => [['baseRevision' => 1]];
    yield 'invalid save ID' => [['saveId' => 0, 'baseRevision' => 1]];
    yield 'invalid revision' => [['saveId' => 1, 'baseRevision' => -1]];
    yield 'string revision' => [['saveId' => 1, 'baseRevision' => '1']];
    yield 'empty device ID' => [['deviceId' => ' ']];
    yield 'long device ID' => [['deviceId' => str_repeat('a', 129)]];
    yield 'invalid device name' => [['deviceName' => 123]];
    yield 'long device name' => [['deviceName' => str_repeat('a', 129)]];
  }

  #[DataProvider('invalidBodies')]
  public function testRejectsInvalidBodies(string $body): void
  {
    $this->expectException(InvalidSaveException::class);
    (new SaveUpdateRequestParser())->parse(self::request($body));
  }

  public static function invalidBodies(): iterable
  {
    yield 'malformed JSON' => ['{"save":'];
    yield 'array' => ['[]'];
    yield 'null' => ['null'];
    yield 'oversized body' => [str_repeat(' ', 2 * 1024 * 1024 + 1)];
  }

  public function testRejectsOversizedSaveWithValidEnvelope(): void
  {
    $payload = self::validPayload();
    $payload['save'] = ['schemaVersion' => 1, 'data' => str_repeat('a', 1024 * 1024)];

    $this->expectException(InvalidSaveException::class);
    $this->expectExceptionMessage('Save data exceeds maximum allowed size');
    (new SaveUpdateRequestParser())->parse(
      self::request(json_encode($payload, JSON_THROW_ON_ERROR)),
    );
  }

  private static function validPayload(): array
  {
    return [
      'schemaVersion' => 1,
      'deviceId' => 'android',
      'deviceName' => 'My phone',
      'save' => [
        'schemaVersion' => 1,
        'inventory' => new \stdClass(),
        'quests' => [],
      ],
    ];
  }

  private static function request(string $body): ServerRequestInterface
  {
    return (new ServerRequestFactory())->createServerRequest('PUT', '/v1/save')
      ->withHeader('Content-Type', 'application/json')
      ->withBody((new StreamFactory())->createStream($body));
  }
}
