import { PatreonNavigationError } from "./patreon-api-error";

interface Dependencies {
  readonly flushLocalSave: () => Promise<void>;
  readonly isCurrentAccount: () => boolean;
  readonly navigate: (url: string) => void;
}

export async function navigateToPatreon(
  authorizationUrl: string,
  signal: AbortSignal,
  dependencies: Dependencies,
): Promise<void> {
  function assertCanNavigate() {
    signal.throwIfAborted();

    if (!dependencies.isCurrentAccount()) {
      throw new PatreonNavigationError(
        "Your signed-in account has changed. Please try again.",
      );
    }
  }

  assertCanNavigate();

  try {
    await dependencies.flushLocalSave();
  } catch {
    throw new PatreonNavigationError(
      "Your local progression could not be saved. Please try again before leaving the game.",
    );
  }

  assertCanNavigate();
  dependencies.navigate(authorizationUrl);
}
