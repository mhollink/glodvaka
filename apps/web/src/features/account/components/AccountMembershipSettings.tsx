import Divider from "@mui/material/Divider";
import type { User } from "firebase/auth";
import { useMemo } from "react";
import { PatreonSettings } from "@/features/patreon/components/PatreonSettings";
import { createFirebasePatreonApi } from "@/features/patreon/firebase-patreon-api";
import type { PatreonCallbackResult } from "@/features/patreon/patreon-types";
import { createFirebaseAccountApi } from "../firebase-account-api";
import { useAccountSettings } from "../use-account-settings";
import { MembershipSettings } from "./MembershipSettings";

interface Props {
  readonly user: User;
  readonly callbackResult: PatreonCallbackResult | null;
  readonly onDismissCallback: () => void;
}

export function AccountMembershipSettings({
  user,
  callbackResult,
  onDismissCallback,
}: Props) {
  const accountApi = useMemo(() => createFirebaseAccountApi(user), [user]);
  const patreonApi = useMemo(() => createFirebasePatreonApi(user), [user]);
  const connection = useAccountSettings(accountApi, patreonApi);

  return (
    <>
      <PatreonSettings
        user={user}
        callbackResult={callbackResult}
        onDismissCallback={onDismissCallback}
        connection={connection}
      />
      <Divider />
      <MembershipSettings lookup={connection.lookup} />
    </>
  );
}
