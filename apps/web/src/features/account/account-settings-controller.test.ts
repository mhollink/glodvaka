import { describe, expect, it, vi } from "vitest";
import type { AccountApi } from "./account-api";
import {
  createAccountSettingsController,
  getPatreonConnectionStatus,
} from "./account-settings-controller";
import type { AccountInformation, MembershipStatus } from "./account-types";

function account(
  connected: boolean,
  status: MembershipStatus,
): AccountInformation {
  return {
    user: { id: 1 },
    patreon: { connected },
    membership: { status, verifiedAt: "2027-01-01T10:00:00Z" },
  };
}

function setup(initial: AccountInformation) {
  const retrieve = vi.fn<AccountApi["retrieve"]>().mockResolvedValue(initial);
  const connect = vi.fn(async (_signal?: AbortSignal) => ({
    authorizationUrl: "https://www.patreon.com/oauth2/authorize",
  }));
  const disconnect = vi.fn(async (_signal?: AbortSignal) => undefined);
  const controller = createAccountSettingsController(
    { retrieve },
    { connect, disconnect },
  );
  return { controller, retrieve, connect, disconnect };
}

describe("account settings controller", () => {
  it("uses one account read for both statuses, including a complimentary membership", async () => {
    const { controller, retrieve } = setup(account(false, "active"));
    await controller.start(true);

    const { lookup } = controller.getSnapshot();
    expect(getPatreonConnectionStatus(lookup)).toBe("disconnected");
    expect(lookup).toEqual({
      status: "ready",
      account: account(false, "active"),
    });
    expect(retrieve).toHaveBeenCalledOnce();
    controller.stop();
  });

  it("refreshes both statuses after disconnecting and preserves a complimentary membership", async () => {
    const { controller, retrieve, disconnect } = setup(account(true, "active"));
    await controller.start(true);
    retrieve.mockResolvedValue(account(false, "active"));
    await controller.disconnect();

    expect(disconnect).toHaveBeenCalledOnce();
    expect(retrieve).toHaveBeenCalledTimes(2);
    expect(controller.getSnapshot().lookup).toEqual({
      status: "ready",
      account: account(false, "active"),
    });
    controller.stop();
  });

  it("rechecks an ambiguous disconnect failure instead of keeping a stale membership", async () => {
    const { controller, retrieve, disconnect } = setup(account(true, "active"));
    await controller.start(true);
    disconnect.mockRejectedValueOnce(new Error("network"));
    retrieve.mockResolvedValue(account(false, "inactive"));
    await controller.disconnect();

    expect(controller.getSnapshot().lookup).toEqual({
      status: "ready",
      account: account(false, "inactive"),
    });
    expect(controller.getSnapshot().operationError).not.toBeNull();
    controller.stop();
  });

  it("does not allow overlapping status lookups", async () => {
    const { controller, retrieve } = setup(account(true, "active"));
    let finish!: (value: AccountInformation) => void;
    retrieve.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );

    const initial = controller.start(true);
    await controller.refresh();
    await controller.refresh();
    expect(retrieve).toHaveBeenCalledOnce();
    finish(account(true, "active"));
    await initial;
    controller.stop();
  });

  it("ignores an aborted lookup started before disconnecting", async () => {
    const { controller, retrieve } = setup(account(true, "active"));
    await controller.start(true);
    let finish!: (value: AccountInformation) => void;
    retrieve.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );
    const oldLookup = controller.refresh();
    retrieve.mockResolvedValue(account(false, "inactive"));

    await controller.disconnect();
    finish(account(true, "active"));
    await oldLookup;

    expect(controller.getSnapshot().lookup).toEqual({
      status: "ready",
      account: account(false, "inactive"),
    });
    controller.stop();
  });

  it("does not present a cached active membership while offline or after a failed lookup", async () => {
    const { controller, retrieve } = setup(account(true, "active"));
    await controller.start(false);
    expect(retrieve).not.toHaveBeenCalled();
    expect(controller.getSnapshot().lookup).toEqual({ status: "offline" });

    await controller.setOnline(true);
    expect(controller.getSnapshot().lookup.status).toBe("ready");
    controller.setOnline(false);
    expect(controller.getSnapshot().lookup).toEqual({ status: "offline" });

    retrieve.mockRejectedValueOnce(new Error("unavailable"));
    await controller.setOnline(true);
    expect(controller.getSnapshot().lookup.status).toBe("unavailable");

    await controller.refresh({ showLoading: true });
    expect(controller.getSnapshot().lookup.status).toBe("ready");
    controller.stop();
  });

  it("ignores results from a prior account view after stopping", async () => {
    const { controller, retrieve } = setup(account(true, "active"));
    let finish!: (value: AccountInformation) => void;
    retrieve.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve;
        }),
    );

    const initial = controller.start(true);
    controller.stop();
    finish(account(true, "active"));
    await initial;
    expect(controller.getSnapshot().lookup).toEqual({ status: "loading" });

    await controller.start(true);
    expect(controller.getSnapshot().lookup.status).toBe("ready");
    controller.stop();
  });
});
