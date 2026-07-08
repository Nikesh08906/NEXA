import { useState } from "react";
import { useNavigate, Link as RouterLink, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  TextField,
  Typography,
  Stack,
  Alert,
  InputAdornment,
  IconButton,
  Divider,
  Box,
} from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import GoogleIcon from "@mui/icons-material/Google";
import GitHubIcon from "@mui/icons-material/GitHub";
import { AuthLayout } from "../components/AuthLayout";
import { loginSchema, LoginFormData } from "../schemas";
import { supabase } from "../services/supabase";

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const from = location.state?.from?.pathname || "/dashboard";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
    } else {
      navigate(from, { replace: true });
    }
  };

  const handleOAuthLogin = async (provider: "google" | "github") => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });

    if (error) {
      setError(error.message);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your account to continue">
      {error && <Alert severity="error">{error}</Alert>}

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2.5}>
          <TextField
            {...register("email")}
            label="Email address"
            variant="outlined"
            fullWidth
            error={!!errors.email}
            helperText={errors.email?.message}
            autoComplete="email"
            disabled={isLoading}
          />

          <TextField
            {...register("password")}
            label="Password"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            fullWidth
            error={!!errors.password}
            helperText={errors.password?.message}
            autoComplete="current-password"
            disabled={isLoading}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlinedIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Typography
              component={RouterLink}
              to="/forgot-password"
              variant="body2"
              color="primary"
              sx={{ textDecoration: "none", fontWeight: 500 }}
            >
              Forgot password?
            </Typography>
          </Box>

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={isLoading}
            sx={{ mt: 1, py: 1.5 }}
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </Button>
        </Stack>
      </form>

      <Divider sx={{ my: 3, color: "text.secondary", fontSize: "0.875rem" }}>
        OR CONTINUE WITH
      </Divider>

      <Stack direction="row" spacing={2}>
        <Button
          variant="outlined"
          fullWidth
          startIcon={<GoogleIcon />}
          onClick={() => handleOAuthLogin("google")}
          disabled={isLoading}
          sx={{ color: "text.primary", borderColor: "rgba(148, 163, 184, 0.3)" }}
        >
          Google
        </Button>
        <Button
          variant="outlined"
          fullWidth
          startIcon={<GitHubIcon />}
          onClick={() => handleOAuthLogin("github")}
          disabled={isLoading}
          sx={{ color: "text.primary", borderColor: "rgba(148, 163, 184, 0.3)" }}
        >
          GitHub
        </Button>
      </Stack>

      <Typography variant="body2" align="center" sx={{ mt: 4, color: "text.secondary" }}>
        Don't have an account?{" "}
        <Typography
          component={RouterLink}
          to="/register"
          variant="body2"
          color="primary"
          sx={{ textDecoration: "none", fontWeight: 500 }}
        >
          Sign up
        </Typography>
      </Typography>
    </AuthLayout>
  );
};


