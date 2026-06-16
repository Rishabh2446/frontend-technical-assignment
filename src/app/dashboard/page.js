"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import useAuthStore from "@/store/authStore";
import Link from "next/link";

import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
} from "@mui/material";

export default function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <ProtectedRoute>
      <Box
        sx={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          p: 4,
        }}
      >
        <Typography
          variant="h3"
          color="white"
          gutterBottom
        >
          Dashboard
        </Typography>

        <Typography
          variant="h5"
          color="white"
          sx={{ mb: 4 }}
        >
          Welcome, {user?.firstName} 👋
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 4,
            flexWrap: "wrap",
          }}
        >
          <Card
            sx={{
              width: 350,
              borderRadius: 3,
              boxShadow: 6,
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                gutterBottom
              >
                👥 Users
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ mb: 2 }}
              >
                View, search and manage users.
              </Typography>

              <Link href="/users">
                <Button
                  variant="contained"
                >
                  View Users
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card
            sx={{
              width: 350,
              borderRadius: 3,
              boxShadow: 6,
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                gutterBottom
              >
                📦 Products
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ mb: 2 }}
              >
                Browse and manage products.
              </Typography>

              <Link href="/products">
                <Button
                  variant="contained"
                >
                  View Products
                </Button>
              </Link>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </ProtectedRoute>
  );
}