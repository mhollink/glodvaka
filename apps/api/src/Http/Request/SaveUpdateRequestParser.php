<?php

declare(strict_types=1);

namespace Glodvaka\Api\Http\Request;

use Glodvaka\Api\Save\InvalidSaveException;
use Glodvaka\Api\Save\SaveUpdate;
use JsonException;
use Psr\Http\Message\ServerRequestInterface;
use stdClass;

final readonly class SaveUpdateRequestParser
{
    private const int MAX_BODY_BYTES = 2 * 1024 * 1024;
    private const int MAX_SAVE_BYTES = 1024 * 1024;

    public function parse(
        ServerRequestInterface $request,
    ): SaveUpdate {
        $body = $request->getBody()->read(self::MAX_BODY_BYTES + 1);

        if (strlen($body) > self::MAX_BODY_BYTES) {
            throw new InvalidSaveException('Request is too large');
        }

        try {
            $data = json_decode(
                $body,
                false,
                512,
                JSON_THROW_ON_ERROR,
            );
        } catch (JsonException $exception) {
            throw new InvalidSaveException(
                'Invalid JSON request body',
                0,
                $exception,
            );
        }

        if (!$data instanceof stdClass) {
            throw new InvalidSaveException(
                'Expected a JSON object',
            );
        }

        $saveId = $data->saveId ?? null;
        $baseRevision = $data->baseRevision ?? null;
        $schemaVersion = $data->schemaVersion ?? null;
        $deviceId = $data->deviceId ?? null;
        $deviceName = $data->deviceName ?? null;
        $save = $data->save ?? null;

        if ($saveId !== null && (!is_int($saveId) || $saveId < 1)) {
            throw new InvalidSaveException('Invalid save ID');
        }

        if ($baseRevision !== null && (!is_int($baseRevision) || $baseRevision < 1)) {
            throw new InvalidSaveException('Invalid base revision');
        }

        if (($saveId === null) !== ($baseRevision === null)) {
            throw new InvalidSaveException('Save ID and base revision must be provided together');
        }

        if (!is_int($schemaVersion) || $schemaVersion < 1) {
            throw new InvalidSaveException('Invalid schema version');
        }

        if (!is_string($deviceId) || trim($deviceId) === '' || strlen($deviceId) > 128) {
            throw new InvalidSaveException('Invalid device ID');
        }

        if ($deviceName !== null && (!is_string($deviceName) || strlen($deviceName) > 128)) {
            throw new InvalidSaveException('Invalid device name');
        }

        if (!$save instanceof stdClass) {
            throw new InvalidSaveException('Missing or invalid save data');
        }

        if (($save->schemaVersion ?? null) !== $schemaVersion) {
            throw new InvalidSaveException('Save schema version does not match request');
        }

        $saveData = json_encode($save, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

        if (strlen($saveData) > self::MAX_SAVE_BYTES) {
            throw new InvalidSaveException('Save data exceeds maximum allowed size');
        }

        return new SaveUpdate(
            saveId: $saveId,
            baseRevision: $baseRevision,
            saveData: $saveData,
            schemaVersion: $schemaVersion,
            deviceId: $deviceId,
            deviceName: $deviceName,
        );
    }
}