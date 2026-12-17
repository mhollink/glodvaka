import { createContext } from "react";
import type { SyncController } from "./sync-controller";

export const SyncContext =
    createContext<SyncController | null>(null);