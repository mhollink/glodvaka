import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { initializeAnalytics } from "@/analytics/posthog";
import { App } from "@/app/App";
import { AppProviders } from "@/app/providers";
import { createGameApplication } from "@/game";
import { createRuntimeCoordinator } from "@/game/runtime/ownership/runtime-coordinator";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Unable to bootstrap React: root element is missing.");
}

initializeAnalytics();
const reactRoot = createRoot(root);

if (!navigator.locks || typeof BroadcastChannel === "undefined") {
  reactRoot.render(
    <p>
      Your browser does not support safe game sessions. Please use a supported
      browser.
    </p>,
  );
} else {
  const coordinator = createRuntimeCoordinator({
    locks: navigator.locks,
    channel: new BroadcastChannel("glodvaka:runtime"),
    createRuntime: createGameApplication,
  });

  reactRoot.render(
    <StrictMode>
      <AppProviders coordinator={coordinator}>
        <App />
      </AppProviders>
    </StrictMode>,
  );

  void coordinator.initialize();
}
