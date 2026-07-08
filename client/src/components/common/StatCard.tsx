import { Box, Typography } from "@mui/material";

type StatCardProps = {
  label: string;
  value: string;
  detail: string;
};

export function StatCard({ label, value, detail }: StatCardProps) {
  return (
    <Box
      className="nexa-surface"
      sx={{
        p: 2.25,
        minHeight: 146,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Typography variant="overline" color="text.secondary">
        {label}
      </Typography>
      <Box>
        <Typography variant="h4" fontWeight={800}>
          {value}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
          {detail}
        </Typography>
      </Box>
    </Box>
  );
}

