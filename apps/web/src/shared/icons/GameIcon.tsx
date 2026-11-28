import type { IconDefinition } from "@runemark/domain";
import { resolveIcon } from "./icon-registry";

interface Props {
  readonly icon?: IconDefinition | undefined;
  readonly size?: number | string | undefined;
  readonly label?: string;
}

export function GameIcon({ icon, size = 24, label }: Props) {
  const Icon = resolveIcon(icon?.name);

  return (
    <Icon
      size={size}
      color={icon?.color ?? "currentColor"}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
