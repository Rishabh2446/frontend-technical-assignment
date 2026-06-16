"use client";

import { useState } from "react";
import api from "@/services/api";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/authStore";

import {
  Box,
  Button,
  TextField,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();
  const { setAuth } = useAuthStore();

  const handleLogin = async () => {
    try {
      const response = await api.post("/auth/login", {
        username,
        password,
      });

      setAuth(response.data);

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Login Failed!");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        p: 2,
      }}
    >
      <Card
        sx={{
          width: 450,
          borderRadius: 4,
          boxShadow: 10,
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
          >
            Admin Login
          </Typography>

          <Typography
            variant="body2"
            align="center"
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            Login to access dashboard
          </Typography>

          <TextField
            fullWidth
            label="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            sx={{ mb: 3 }}
          />

          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleLogin}
          >
            Login
          </Button>

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3 }}
          >
            Demo Credentials
          </Typography>

          <Typography
            variant="body2"
            align="center"
          >
            Username: emilys
          </Typography>

          <Typography
            variant="body2"
            align="center"
          >
            Password: emilyspass
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}