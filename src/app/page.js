"use client";

import Link from "next/link";
import { Box, Button, Typography, Paper } from "@mui/material";

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
        p: 3,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          p: 5,
          maxWidth: 700,
          textAlign: "center",
          borderRadius: 4,
        }}
      >
        <Typography
          variant="h3"
          fontWeight="bold"
          gutterBottom
        >
          Frontend Technical Assessment
        </Typography>

        

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          This project demonstrates authentication,
          protected routes, state management using
          Zustand, responsive Material UI components,
          user management, product management,
          pagination, search functionality, and API
          integration using DummyJSON.
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          Built with Next.js, Material UI, Zustand,
          and Axios following modern frontend
          development practices.
        </Typography>

        <Link href="/login">
          <Button
            variant="contained"
            size="large"
            sx={{
              px: 5,
              py: 1.5,
              borderRadius: 3,
            }}
          >
            Login to Dashboard
          </Button>
        </Link>
      </Paper>
    </Box>
  );
}