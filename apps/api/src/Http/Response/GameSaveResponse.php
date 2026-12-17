<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http\Response;

use DateTimeImmutable;
use DateTimeZone;
use Glodvaka\Api\Save\GameSave;

final class GameSaveResponse
{
    /**
     * @return array<string, mixed>
     */
    public static function full(GameSave $save): array
    {
        return [
            ...self::metadata($save),
            'save' => json_decode(
                $save->saveData,
                false,
                512,
                JSON_THROW_ON_ERROR,
            ),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function metadata(GameSave $save): array
    {
        return [
            'saveId' => $save->id,
            'revision' => $save->revision,
            'schemaVersion' => $save->schemaVersion,
            'deviceId' => $save->deviceId,
            'deviceName' => $save->deviceName,
            'createdAt' => self::formatTimestamp($save->createdAt),
            'updatedAt' => self::formatTimestamp($save->updatedAt),
        ];
    }


    private static function formatTimestamp(
        string $timestamp,
    ): string {
        return (new DateTimeImmutable(
            $timestamp,
            new DateTimeZone('UTC'),
        ))->format('Y-m-d\TH:i:s.v\Z');
    }
}