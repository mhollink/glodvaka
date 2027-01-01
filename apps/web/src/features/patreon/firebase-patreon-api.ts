import type { User } from "firebase/auth";
import { createFirebaseApiDependencies } from "@/features/auth/firebase-api-dependencies";
import { createPatreonApi } from "./patreon-api";

export function createFirebasePatreonApi(user: User) {
  return createPatreonApi(createFirebaseApiDependencies(user));
}
