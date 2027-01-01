import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { MdWorkspacePremium } from "react-icons/md";
import type { AccountLookup } from "../account-types";

interface Props {
  readonly lookup: AccountLookup;
}

export function MembershipSettings({ lookup }: Props) {
  const status =
    lookup.status === "ready"
      ? lookup.account.membership.status
      : lookup.status;
  const verifiedAt =
    lookup.status === "ready" ? lookup.account.membership.verifiedAt : null;
  const details = {
    loading: {
      label: "Checking membership",
      description: "Checking your GLÓÐVAKA membership.",
    },
    offline: {
      label: "Offline",
      description: "Connect to the internet to check your membership.",
    },
    unavailable: {
      label: "Unavailable",
      description: "Your membership status could not be retrieved.",
    },
    unverifiable: {
      label: "Unverifiable",
      description: "Your membership could not be verified at this time.",
    },
    active: {
      label: "Active",
      description: "Your GLÓÐVAKA membership is active.",
    },
    inactive: {
      label: "Inactive",
      description: "No active GLÓÐVAKA membership detected.",
    },
  }[status];

  return (
    <Stack spacing={1.5}>
      <Stack spacing={0.5}>
        <Stack
          direction="row"
          useFlexGap
          spacing={1}
          sx={{ alignItems: "center", flexWrap: "wrap" }}
        >
          <MdWorkspacePremium size={22} />
          <Typography variant="subtitle1">Membership</Typography>
          <Chip
            label={details.label}
            color={
              status === "active"
                ? "success"
                : status === "offline" ||
                    status === "unverifiable" ||
                    status === "unavailable"
                  ? "warning"
                  : "default"
            }
            variant="outlined"
            size="small"
          />
        </Stack>

        <Typography variant="caption" color="textSecondary">
          {details.description}
        </Typography>
        {verifiedAt && (
          <Typography variant="caption" color="textSecondary">
            Last verified: {new Date(verifiedAt).toLocaleString()}
          </Typography>
        )}
      </Stack>

      <Alert severity="info" sx={{ py: 0.25 }}>
        Patreon memberships are synchronized every 15 minutes. New subscriptions
        and membership changes may take a little while to appear.
      </Alert>
    </Stack>
  );
}
