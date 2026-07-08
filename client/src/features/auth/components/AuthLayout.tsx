import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { Link } from "react-router-dom";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export const AuthLayout = ({ children, title, subtitle }: AuthLayoutProps) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="xs" disableGutters>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Box sx={{ mb: 4, textAlign: "center" }}>
            <Typography
              component={Link}
              to="/"
              variant="h5"
              sx={{
                fontWeight: 800,
                textDecoration: "none",
                color: "text.primary",
                letterSpacing: 1,
              }}
            >
              NEXA
            </Typography>
          </Box>

          <Paper
            className="nexa-surface"
            sx={{
              p: { xs: 3, sm: 4 },
              borderRadius: 3,
              boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
              border: "1px solid rgba(148, 163, 184, 0.1)",
            }}
          >
            <Stack spacing={3}>
              <Box sx={{ textAlign: "center" }}>
                <Typography variant="h5" fontWeight={700} gutterBottom>
                  {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {subtitle}
                </Typography>
              </Box>

              {children}
            </Stack>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};
