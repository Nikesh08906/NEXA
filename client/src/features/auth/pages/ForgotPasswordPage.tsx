import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, TextField, Typography, Stack, Alert } from "@mui/material";
import { AuthLayout } from "../components/AuthLayout";
import { forgotPasswordSchema, ForgotPasswordFormData } from "../schemas";
import { supabase } from "../services/supabase";

export const ForgotPasswordPage = () => {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) {
      setError(error.message);
    } else {
      setSuccess("Check your email for a password reset link.");
    }
    setIsLoading(false);
  };

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="No worries, we'll send you reset instructions."
    >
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

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={isLoading || !!success}
            sx={{ mt: 1, py: 1.5 }}
          >
            {isLoading ? "Sending..." : "Reset password"}
          </Button>
        </Stack>
      </form>

      <Typography variant="body2" align="center" sx={{ mt: 4, color: "text.secondary" }}>
        Remembered your password?{" "}
        <Typography
          component={RouterLink}
          to="/login"
          variant="body2"
          color="primary"
          sx={{ textDecoration: "none", fontWeight: 500 }}
        >
          Back to sign in
        </Typography>
      </Typography>
    </AuthLayout>
  );
};
