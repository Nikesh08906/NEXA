import { useState } from "react";
import { Box, Chip, Drawer, IconButton, Stack, Typography, useMediaQuery, useTheme, AppBar, Toolbar } from "@mui/material";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import type { PropsWithChildren } from "react";
import { NavLink } from "react-router-dom";

const navigation = [
  { label: "Overview", path: "/dashboard", icon: <DashboardOutlinedIcon fontSize="small" /> },
  { label: "Chat", path: "/chat", icon: <ChatOutlinedIcon fontSize="small" /> },
  { label: "Memory", path: "/memory", icon: <StorageOutlinedIcon fontSize="small" /> },
  { label: "Settings", path: "/settings", icon: <SettingsOutlinedIcon fontSize="small" /> },
];

export function AppFrame({ children }: PropsWithChildren) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const SidebarContent = (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        p: 3,
        height: "100%",
        borderRight: isMobile ? "none" : "1px solid rgba(148, 163, 184, 0.14)",
        background: "rgba(5, 10, 20, 0.62)",
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Box
          sx={{
            width: 44,
            height: 44,
            display: "grid",
            placeItems: "center",
            borderRadius: 3,
            background: "linear-gradient(135deg, rgba(125, 211, 252, 0.24), rgba(167, 139, 250, 0.3))",
            border: "1px solid rgba(148, 163, 184, 0.18)",
          }}
        >
          <SmartToyOutlinedIcon />
        </Box>
        <Box>
          <Typography variant="h6" fontWeight={800}>
            Nexa
          </Typography>
          <Typography variant="body2" color="text.secondary">
            AI assistant foundation
          </Typography>
        </Box>
      </Stack>

      <Stack spacing={1}>
        {navigation.map((item) => (
          <Box
            key={item.label}
            component={NavLink}
            to={item.path}
            onClick={() => isMobile && setMobileOpen(false)}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              px: 2,
              py: 1.25,
              borderRadius: 3,
              color: "text.secondary",
              background: "rgba(15, 23, 42, 0.65)",
              border: "1px solid rgba(148, 163, 184, 0.08)",
              textDecoration: "none",
              transition: "all 0.2s ease",
              "&.active": {
                color: "primary.main",
                background: "rgba(125, 211, 252, 0.1)",
                borderColor: "rgba(125, 211, 252, 0.2)",
              },
              "&:hover": {
                background: "rgba(15, 23, 42, 0.85)",
              }
            }}
          >
            {item.icon}
            <Typography variant="body2" fontWeight={600}>
              {item.label}
            </Typography>
          </Box>
        ))}
      </Stack>

      <Box sx={{ mt: "auto" }} className="nexa-surface">
        <Stack spacing={1.5} sx={{ p: 2 }}>
          <Chip label="Phase 1" color="primary" size="small" sx={{ width: "fit-content" }} />
          <Typography variant="subtitle1" fontWeight={700}>
            Foundation ready
          </Typography>
          <Typography variant="body2" color="text.secondary">
            The project structure is prepared for authentication, AI providers, and efficient mobile use.
          </Typography>
        </Stack>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {isMobile && (
        <AppBar 
          position="sticky" 
          elevation={0}
          sx={{ 
            background: "rgba(5, 10, 20, 0.8)", 
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid rgba(148, 163, 184, 0.14)" 
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 800 }}>
              Nexa
            </Typography>
          </Toolbar>
        </AppBar>
      )}

      <Box sx={{ display: "flex", flexGrow: 1 }}>
        <Box
          component="nav"
          sx={{ width: { md: 280 }, flexShrink: { md: 0 } }}
        >
          {isMobile ? (
            <Drawer
              variant="temporary"
              open={mobileOpen}
              onClose={handleDrawerToggle}
              ModalProps={{
                keepMounted: true, // Better open performance on mobile.
              }}
              sx={{
                display: { xs: 'block', md: 'none' },
                '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280, borderRight: 'none' },
              }}
            >
              {SidebarContent}
            </Drawer>
          ) : (
            <Box sx={{ width: 280, position: 'fixed', height: '100vh' }}>
              {SidebarContent}
            </Box>
          )}
        </Box>

        <Box 
          component="main" 
          sx={{ 
            flexGrow: 1, 
            p: { xs: 2, md: 3 },
            ml: { md: "280px" },
            width: { md: `calc(100% - 280px)` }
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

