import type { User } from "firebase/auth";
import { auth } from "@/features/auth/firebase";

export function createFirebaseApiDependencies(user: User) {
  const uid = user.uid;

  function assertCurrentAccount() {
    if (auth.currentUser?.uid !== uid) {
      throw new Error("Authenticated account has changed.");
    }
  }

  return {
    baseUrl: import.meta.env.VITE_API_BASE_URL ?? "",

    getIdToken: async () => {
      assertCurrentAccount();
      const token = await user.getIdToken();
      assertCurrentAccount();
      return token;
    },

    fetch: async (input: RequestInfo | URL, init?: RequestInit) => {
      assertCurrentAccount();
      const response = await globalThis.fetch(input, init);
      assertCurrentAccount();
      return response;
    },
  };
}
