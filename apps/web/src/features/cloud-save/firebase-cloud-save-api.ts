import type { User } from "firebase/auth";
import { auth } from "@/features/auth/firebase";
import { createCloudSaveApi } from "./cloud-save-api";

export function createFirebaseCloudSaveApi(user: User) {
  const uid = user.uid;

  return createCloudSaveApi({
    baseUrl: import.meta.env.VITE_API_BASE_URL,

    getIdToken: async () => {
      if (auth.currentUser?.uid !== uid) {
        throw new Error("Authenticated account has changed.");
      }

      const token = await user.getIdToken();

      if (auth.currentUser?.uid !== uid) {
        throw new Error("Authenticated account has changed.");
      }

      return token;
    },

    fetch: globalThis.fetch.bind(globalThis),
  });
}
