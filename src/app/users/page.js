"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import ProtectedRoute from "@/components/ProtectedRoute";
import useUserStore from "@/store/userStore";

import {
  Container,
  Box,
  Typography,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";

export default function UsersPage() {
  const {
    users,
    loading,
    fetchUsers,
    searchUsers,
  } = useUserStore();

  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchUsers(page);
  }, [page]);

  const handleSearch = (e) => {
    const value = e.target.value;

    if (value) {
      searchUsers(value);
    } else {
      fetchUsers(page);
    }
  };

  return (
    <ProtectedRoute>
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "#f5f5f5",
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            fontWeight="bold"
            gutterBottom
          >
            Users Management
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mb: 4 }}
          >
            Search and manage users
          </Typography>

          <Paper
            sx={{
              p: 2,
              mb: 3,
              borderRadius: 3,
            }}
          >
            <TextField
              fullWidth
              label="Search Users"
              onChange={handleSearch}
            />
          </Paper>

          {loading && (
            <Typography
              variant="h6"
              sx={{ mb: 2 }}
            >
              Loading...
            </Typography>
          )}

          <TableContainer
            component={Paper}
            sx={{
              borderRadius: 3,
              boxShadow: 4,
            }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <strong>Name</strong>
                  </TableCell>

                  <TableCell>
                    <strong>Email</strong>
                  </TableCell>

                  <TableCell>
                    <strong>Gender</strong>
                  </TableCell>

                  <TableCell>
                    <strong>Phone</strong>
                  </TableCell>

                  <TableCell>
                    <strong>Company</strong>
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {users.map((user) => (
                  <TableRow
                    key={user.id}
                    hover
                  >
                    <TableCell>
                      <Link
                        href={`/users/${user.id}`}
                        style={{
                          textDecoration:
                            "none",
                          fontWeight: "bold",
                        }}
                      >
                        {user.firstName}{" "}
                        {user.lastName}
                      </Link>
                    </TableCell>

                    <TableCell>
                      {user.email}
                    </TableCell>

                    <TableCell>
                      {user.gender}
                    </TableCell>

                    <TableCell>
                      {user.phone}
                    </TableCell>

                    <TableCell>
                      {user.company?.name}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Box
            sx={{
              display: "flex",
              justifyContent:
                "center",
              alignItems: "center",
              gap: 2,
              mt: 4,
            }}
          >
            <Button
              variant="outlined"
              onClick={() =>
                setPage((prev) =>
                  Math.max(prev - 1, 1)
                )
              }
            >
              Previous
            </Button>

            <Typography>
              Page {page}
            </Typography>

            <Button
              variant="contained"
              onClick={() =>
                setPage(
                  (prev) => prev + 1
                )
              }
            >
              Next
            </Button>
          </Box>
        </Container>
      </Box>
    </ProtectedRoute>
  );
}