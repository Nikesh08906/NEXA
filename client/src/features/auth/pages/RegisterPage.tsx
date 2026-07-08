import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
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
} from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import { AuthLayout } from "../components/AuthLayout";
import { registerSchema, RegisterFormData } from "../schemas";
import { supabase } from "../services/supabase";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
    } else {
      setSuccess("Registration successful! Please check your email to verify your account.");
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout title="Create an account" subtitle="Join Nexa AI Assistant Platform today">
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2.5}>
          <TextField
            {...register("email")}
            label="Email address"
            variant="outlined"
            fullWidth
            error={!!errors.email}
            helperText={errors.email?.message}
            disabled={isLoading || !!success}
          />

          <TextField
            {...register("password")}
            label="Password"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            fullWidth
            error={!!errors.password}
            helperText={errors.password?.message}
            disabled={isLoading || !!success}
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

          <TextField
            {...register("confirmPassword")}
            label="Confirm password"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            fullWidth
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
            disabled={isLoading || !!success}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={isLoading || !!success}
            sx={{ mt: 1, py: 1.5 }}
          >
            {isLoading ? "Creating account..." : "Sign up"}
          </Button>
        </Stack>
      </form>

      <Typography variant="body2" align="center" sx={{ mt: 4, color: "text.secondary" }}>
        Already have an account?{" "}
        <Typography
          component={RouterLink}
          to="/login"
          variant="body2"
          color="primary"
          sx={{ textDecoration: "none", fontWeight: 500 }}
        >
          Sign in
        </Typography>
      </Typography>
    </AuthLayout>
  );
};
