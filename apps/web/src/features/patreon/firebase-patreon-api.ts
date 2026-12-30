import type { User } from "firebase/auth";
import { auth } from "@/features/auth/firebase";
import { createPatreonApi } from "./patreon-api";

export function createFirebasePatreonApi(user: User) {
  const uid = user.uid;

  function assertCurrentAccount() {
    if (auth.currentUser?.uid !== uid) {
      throw new Error("Authenticated account has changed.");
    }
  }

  return createPatreonApi({
    baseUrl: import.meta.env.VITE_API_BASE_URL ?? "",

    getIdToken: async () => {
      assertCurrentAccount();
      const token = await user.getIdToken();
      assertCurrentAccount();
      return token;
    },

    fetch: async (input, init) => {
      assertCurrentAccount();
      const response = await globalThis.fetch(input, init);
      assertCurrentAccount();
      return response;
    },
  });
}
