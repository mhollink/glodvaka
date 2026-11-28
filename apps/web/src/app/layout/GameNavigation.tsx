import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { NavLink } from "react-router";
import { navigationItems } from "./navigation";

export function GameNavigation() {
  return (
    <Box
      component="nav"
      aria-label="Main navigation"
      sx={{
        bgcolor: "background.paper",
        borderColor: "divider",
        borderTop: { xs: 1, md: 0 },
        borderBottom: { xs: 0, md: 1 },
        display: "flex",
        justifyContent: { xs: "space-around", md: "center" },
        gap: { xs: 0, md: 2 },
        pb: {
          xs: "env(safe-area-inset-bottom, 0px)",
          md: 0,
        },
      }}
    >
      {navigationItems.map((item) => {
        const Icon = item.icon;

        return (
          <Box
            key={item.to}
            component={NavLink}
            to={item.to}
            sx={{
              position: "relative",
              display: "flex",
              flexDirection: {
                xs: "column",
                md: "row",
              },
              alignItems: "center",
              justifyContent: "center",
              gap: { xs: 0.5, md: 1 },
              flex: { xs: 1, md: "0 1 160px" },
              minWidth: 0,
              px: { xs: 0.5, md: 2 },
              py: 1.25,
              color: "text.secondary",
              textDecoration: "none",
              "&:hover": {
                bgcolor: "action.hover",
              },
              "&.active": {
                color: "primary.main",
              },
              "&.active::after": {
                content: '""',
                position: "absolute",
                left: 0,
                right: 0,
                top: { xs: 0, md: "auto" },
                bottom: { xs: "auto", md: 0 },
                height: 2,
                bgcolor: "primary.main",
              },
            }}
          >
            <Icon size={20} aria-hidden />

            <Typography
              variant="body2"
              sx={{
                display: { xs: "none", md: "block" },
                fontWeight: "inherit",
              }}
            >
              {item.label}
            </Typography>

            <Typography
              variant="caption"
              sx={{ display: { xs: "block", md: "none" } }}
            >
              {item.mobileLabel}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}
