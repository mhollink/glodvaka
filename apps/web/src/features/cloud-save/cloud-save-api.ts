import { CloudSaveApiError } from "./cloud-save-api-error";
import type {
  CloudSave,
  CloudSaveMetadata,
  CloudSaveUpdate,
} from "./cloud-save-types";

interface Dependencies {
  readonly baseUrl: string;
  readonly getIdToken: () => Promise<string>;
  readonly fetch: typeof fetch;
}

export function createCloudSaveApi(dependencies: Dependencies) {
  const baseUrl = dependencies.baseUrl.replace(/\/+$/, "");

  async function request(
    method: "GET" | "PUT",
    body?: CloudSaveUpdate,
    signal?: AbortSignal,
  ): Promise<Response> {
    const token = await dependencies.getIdToken();

    return dependencies.fetch(`${baseUrl}/save`, {
      method,
      signal,
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  }

  async function readResponse(response: Response): Promise<unknown> {
    const body: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      throw new CloudSaveApiError(response.status, body);
    }

    return body;
  }

  async function retrieve(signal?: AbortSignal): Promise<CloudSave | null> {
    const response = await request("GET", undefined, signal);

    if (response.status === 404) {
      const body: unknown = await response.json();

      if (
        typeof body === "object" &&
        body !== null &&
        "error" in body &&
        body.error === "save_not_found"
      ) {
        return null;
      }

      throw new CloudSaveApiError(404, body);
    }

    const body = await readResponse(response);

    return parseCloudSave(body);
  }

  async function synchronize(
    update: CloudSaveUpdate,
    signal?: AbortSignal,
  ): Promise<CloudSaveMetadata> {
    const response = await request("PUT", update, signal);

    return parseMetadata(await readResponse(response));
  }

  return {
    retrieve,
    synchronize,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

function parseMetadata(value: unknown): CloudSaveMetadata {
  if (
    !isRecord(value) ||
    !isPositiveInteger(value.saveId) ||
    !isPositiveInteger(value.revision) ||
    !isPositiveInteger(value.schemaVersion) ||
    typeof value.deviceId !== "string" ||
    (value.deviceName !== null && typeof value.deviceName !== "string") ||
    typeof value.createdAt !== "string" ||
    typeof value.updatedAt !== "string"
  ) {
    throw new Error("Invalid cloud save response.");
  }

  return {
    saveId: value.saveId,
    revision: value.revision,
    schemaVersion: value.schemaVersion,
    deviceId: value.deviceId,
    deviceName: value.deviceName,
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
  };
}

function parseCloudSave(value: unknown): CloudSave {
  const metadata = parseMetadata(value);

  if (!isRecord(value) || !isRecord(value.save)) {
    throw new Error("Invalid cloud save data.");
  }

  return {
    ...metadata,
    save: value.save,
  };
}

export type CloudSaveApi = ReturnType<typeof createCloudSaveApi>;
