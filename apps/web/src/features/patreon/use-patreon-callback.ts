import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { readPatreonCallback } from "./patreon-callback";
import type { PatreonCallbackResult } from "./patreon-types";

export function usePatreonCallback() {
  const [params, setParams] = useSearchParams();
  const [result, setResult] = useState<PatreonCallbackResult | null>(
    () => readPatreonCallback(params)?.result ?? null,
  );

  useEffect(() => {
    const callback = readPatreonCallback(params);
    if (!callback) return;

    setResult(callback.result);
    setParams(callback.remainingParams, { replace: true });
  }, [params, setParams]);

  return {
    result,
    dismiss: () => setResult(null),
  };
}
