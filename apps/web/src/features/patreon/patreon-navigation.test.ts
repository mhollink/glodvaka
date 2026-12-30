import { describe, expect, it, vi } from "vitest";
import { navigateToPatreon } from "./patreon-navigation";

const url = "https://www.patreon.com/oauth2/authorize";

describe("Patreon navigation", () => {
  it("waits for local progression to be persisted before leaving the game", async () => {
    let saved = false;
    const navigate = vi.fn(() => {
      expect(saved).toBe(true);
    });

    await navigateToPatreon(url, new AbortController().signal, {
      flushLocalSave: async () => {
        await Promise.resolve();
        saved = true;
      },
      isCurrentAccount: () => true,
      navigate,
    });

    expect(navigate).toHaveBeenCalledExactlyOnceWith(url);
  });

  it("does not leave when local persistence fails", async () => {
    const navigate = vi.fn();

    await expect(
      navigateToPatreon(url, new AbortController().signal, {
        flushLocalSave: async () => {
          throw new Error("storage failed");
        },
        isCurrentAccount: () => true,
        navigate,
      }),
    ).rejects.toThrow("Your local progression could not be saved");

    expect(navigate).not.toHaveBeenCalled();
  });

  it("does not navigate if the authenticated account changed while saving", async () => {
    let currentAccount = true;
    const navigate = vi.fn();

    await expect(
      navigateToPatreon(url, new AbortController().signal, {
        flushLocalSave: async () => {
          currentAccount = false;
        },
        isCurrentAccount: () => currentAccount,
        navigate,
      }),
    ).rejects.toThrow("Your signed-in account has changed");

    expect(navigate).not.toHaveBeenCalled();
  });

  it("does not navigate after cancellation while saving", async () => {
    const controller = new AbortController();
    const navigate = vi.fn();

    await expect(
      navigateToPatreon(url, controller.signal, {
        flushLocalSave: async () => controller.abort(),
        isCurrentAccount: () => true,
        navigate,
      }),
    ).rejects.toMatchObject({ name: "AbortError" });

    expect(navigate).not.toHaveBeenCalled();
  });
});
