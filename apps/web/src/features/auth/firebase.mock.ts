import { vi } from "vitest";

export const auth = {
  currentUser: null,
  authStateReady: vi.fn().mockResolvedValue(undefined),
};

export const googleAuthProvider = {};
