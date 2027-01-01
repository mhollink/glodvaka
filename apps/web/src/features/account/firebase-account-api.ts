import type { User } from "firebase/auth";
import { createFirebaseApiDependencies } from "@/features/auth/firebase-api-dependencies";
import { createAccountApi } from "./account-api";

export function createFirebaseAccountApi(user: User) {
  return createAccountApi(createFirebaseApiDependencies(user));
}
