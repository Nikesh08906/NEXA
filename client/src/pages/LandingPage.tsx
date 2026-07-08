import { Box, Button, Chip, Container, Grid, Paper, Stack, Typography } from "@mui/material";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import { motion } from "framer-motion";
import { AppFrame } from "../components/layout/AppFrame";
import { StatCard } from "../components/common/StatCard";
import { Link as RouterLink } from "react-router-dom";
import { useAuth } from "../features/auth/hooks/useAuth";

const metrics = [
  {
    label: "Authentication",
    value: "Phase 1",
    detail: "Supabase authentication with email/password and OAuth.",
  },
  {
    label: "Security",
    value: "Protected",
    detail: "JWT session management with automatic token refresh.",
  },
  {
    label: "UI System",
    value: "Professional",
    detail: "Dark, polished shell designed for a college-grade demo.",
  },
];

const prompts = [
  "Summarize a PDF",
  "Draft an email",
  "Explain this image",
  "Generate a presentation",
];

export const LandingPage = () => {
  const { user } = useAuth();

  return (
    <AppFrame>
      <Container maxWidth="xl" disableGutters>
        <Stack spacing={4}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Stack spacing={2} className="nexa-surface" sx={{ p: { xs: 2.5, md: 4 } }}>
              <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 1 }}>
                <Chip icon={<VerifiedOutlinedIcon />} label="Phase 1 Active" color="primary" />
                <Chip icon={<ShieldOutlinedIcon />} label="Secure by design" variant="outlined" />
                <Chip icon={<BoltOutlinedIcon />} label="Provider-ready" variant="outlined" />
              </Stack>

              <Box>
                <Typography variant="overline" color="primary.main" letterSpacing={2}>
                  NEXA
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 800, mt: 0.5 }}>
                  A professional AI assistant platform foundation.
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760, mt: 1.5 }}>
                  Nexa is scaffolded as a scalable assistant platform with clear boundaries for AI providers,
                  document workflows, memory, authentication, and future product modules.
                </Typography>
              </Box>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 2 }}>
                {user ? (
                  <Button
                    component={RouterLink}
                    to="/dashboard"
                    variant="contained"
                    startIcon={<RocketLaunchOutlinedIcon />}
                    size="large"
                  >
                    Go to Dashboard
                  </Button>
                ) : (
                  <>
                    <Button
                      component={RouterLink}
                      to="/login"
                      variant="contained"
                      startIcon={<RocketLaunchOutlinedIcon />}
                      size="large"
                    >
                      Sign In
                    </Button>
                    <Button
                      component={RouterLink}
                      to="/register"
                      variant="outlined"
                      size="large"
                    >
                      Create Account
                    </Button>
                  </>
                )}
              </Stack>
            </Stack>
          </motion.div>

          <Grid container spacing={2.5}>
            {metrics.map((metric) => (
              <Grid item xs={12} md={4} key={metric.label}>
                <StatCard {...metric} />
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={2.5}>
            <Grid item xs={12} lg={7}>
              <Paper
                className="nexa-surface"
                sx={{ p: { xs: 2.5, md: 3 }, minHeight: 340 }}
              >
                <Stack spacing={2.5}>
                  <Box>
                    <Typography variant="h5" fontWeight={800}>
                      Starter workspace
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                      A clean surface for the first production chat experience, built without locking us into a
                      brittle structure.
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      border: "1px solid rgba(148, 163, 184, 0.14)",
                      background: "rgba(15, 23, 42, 0.7)",
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      Assistant
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 0.75 }}>
                      Hi, I am Nexa. Phase 1 Authentication is complete. Please sign in to access the dashboard.
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    {prompts.map((prompt) => (
                      <Chip key={prompt} label={prompt} variant="outlined" sx={{ borderRadius: 2 }} />
                    ))}
                  </Stack>
                </Stack>
              </Paper>
            </Grid>

            <Grid item xs={12} lg={5}>
              <Stack spacing={2.5}>
                <Paper className="nexa-surface" sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={800}>
                    Phase 1 summary
                  </Typography>
                  <Stack spacing={1.25} sx={{ mt: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      - Supabase Authentication integrated
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      - Email/Password and OAuth ready
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      - Session context and protected routes
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      - Polished auth UI components
                    </Typography>
                  </Stack>
                </Paper>

                <Paper className="nexa-surface" sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={800}>
                    Next build phase
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    The next step will be connecting AI providers and building the core chat flow.
                  </Typography>
                </Paper>
              </Stack>
            </Grid>
          </Grid>
        </Stack>
      </Container>
    </AppFrame>
  );
};
