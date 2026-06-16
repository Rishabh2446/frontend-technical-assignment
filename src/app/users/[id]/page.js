"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";

import useUserStore from "@/store/userStore";

import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  Divider,
} from "@mui/material";

export default function UserDetailPage({
  params,
}) {
  const resolvedParams = use(params);

  const { fetchUserById } =
    useUserStore();

  const [user, setUser] =
    useState(null);

  useEffect(() => {
    const getUser = async () => {
      const data =
        await fetchUserById(
          resolvedParams.id
        );

      setUser(data);
    };

    getUser();
  }, [
    resolvedParams.id,
    fetchUserById,
  ]);

  if (!user) {
    return (
      <Typography
        variant="h5"
        sx={{
          textAlign: "center",
          mt: 5,
        }}
      >
        Loading...
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        py: 5,
      }}
    >
      <Container maxWidth="md">
        <Card
          sx={{
            borderRadius: 4,
            boxShadow: 6,
          }}
        >
          <CardContent
            sx={{ p: 4 }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection:
                  "column",
                alignItems:
                  "center",
                mb: 3,
              }}
            >
              

              <Typography
                variant="h4"
                gutterBottom
              >
                {user.firstName}{" "}
                {user.lastName}
              </Typography>

              <Typography
                color="text.secondary"
              >
                User Profile
              </Typography>
            </Box>

            <Divider
              sx={{ mb: 3 }}
            />

            <Typography
              sx={{ mb: 1 }}
            >
              <strong>
                Email:
              </strong>{" "}
              {user.email}
            </Typography>

            <Typography
              sx={{ mb: 1 }}
            >
              <strong>
                Phone:
              </strong>{" "}
              {user.phone}
            </Typography>

            <Typography
              sx={{ mb: 1 }}
            >
              <strong>
                Gender:
              </strong>{" "}
              {user.gender}
            </Typography>

            <Typography
              sx={{ mb: 1 }}
            >
              <strong>
                Age:
              </strong>{" "}
              {user.age}
            </Typography>

            <Typography
              sx={{ mb: 1 }}
            >
              <strong>
                Company:
              </strong>{" "}
              {user.company?.name}
            </Typography>

            <Typography
              sx={{ mb: 3 }}
            >
              <strong>
                Address:
              </strong>{" "}
              {
                user.address
                  ?.address
              }
            </Typography>

            <Link
              href="/users"
              style={{
                textDecoration:
                  "none",
              }}
            >
              <Button
                variant="contained"
                size="large"
              >
                ← Back to Users
              </Button>
            </Link>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}