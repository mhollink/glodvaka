export class CloudSaveApiError extends Error {
  public readonly status: number;
  public readonly body: unknown;

  constructor(status: number, body: unknown) {
    super(`Cloud save request failed (${status})`);
    this.name = "CloudSaveApiError";
    this.status = status;
    this.body = body;
  }
}
