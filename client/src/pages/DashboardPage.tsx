import { Box, Button, Container, Stack, Typography, Paper } from "@mui/material";
import { motion } from "framer-motion";
import { useAuth } from "../features/auth/hooks/useAuth";
import { AppFrame } from "../components/layout/AppFrame";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";

export const DashboardPage = () => {
  const { user, signOut } = useAuth();

  return (
    <AppFrame>
      <Container maxWidth="xl" disableGutters>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Stack spacing={3}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Box>
                <Typography variant="h4" fontWeight={800}>
                  Dashboard
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
                  Welcome back, {user?.user_metadata?.full_name || user?.email}
                </Typography>
              </Box>

              <Button
                variant="outlined"
                color="inherit"
                startIcon={<LogoutOutlinedIcon />}
                onClick={signOut}
              >
                Sign out
              </Button>
            </Box>

            <Paper className="nexa-surface" sx={{ p: { xs: 3, md: 5 }, borderRadius: 3, textAlign: 'center' }}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                Authentication Successful
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: "auto" }}>
                You have reached the protected dashboard. Phase 1 is complete! 
                In Phase 2, this area will become the central hub for the Nexa AI Assistant.
              </Typography>
            </Paper>
          </Stack>
        </motion.div>
      </Container>
    </AppFrame>
  );
};
