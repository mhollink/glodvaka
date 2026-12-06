import Avatar from "@mui/material/Avatar";
import { alpha } from "@mui/material/styles";

interface Props {
    readonly name: string;
    readonly size?: number;
}

export function NpcAvatar({ name, size = 48 }: Props) {
    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join("")
        .toUpperCase();

    return (
        <Avatar
            variant="rounded"
            sx={(theme) => ({
                width: size,
                height: size,
                bgcolor: alpha(theme.palette.primary.main, 0.12),
                color: theme.palette.primary.main,
                border: "1px solid",
                borderColor: alpha(theme.palette.primary.main, 0.25),
                fontSize: size * 0.4,
                fontWeight: 600,
            })}
        >
            {initials}
        </Avatar>
    );
}