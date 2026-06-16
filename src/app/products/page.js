"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import Link from "next/link";

import ProtectedRoute from "@/components/ProtectedRoute";
import useProductStore from "@/store/productStore";

import {
  Container,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  TextField,
  Select,
  MenuItem,
  Button,
} from "@mui/material";

export default function ProductsPage() {
  const {
    products,
    fetchProducts,
    searchProducts,
  } = useProductStore();

  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] =
    useState("");

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  const categories = useMemo(() => {
    return [
      ...new Set(
        products.map(
          (product) => product.category
        )
      ),
    ];
  }, [products]);

  const filteredProducts =
    selectedCategory
      ? products.filter(
          (product) =>
            product.category ===
            selectedCategory
        )
      : products;

  const handleSearch = useCallback(
    (e) => {
      const value = e.target.value;

      if (value) {
        searchProducts(value);
      } else {
        fetchProducts(page);
      }
    },
    [page, fetchProducts, searchProducts]
  );

  return (
    <ProtectedRoute>
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "#f5f5f5",
          py: 4,
        }}
      >
        <Container maxWidth="xl">
          <Typography
            variant="h3"
            fontWeight="bold"
            gutterBottom
          >
            Products Catalog
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mb: 4 }}
          >
            Browse, search and filter
            products
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              mb: 4,
              flexWrap: "wrap",
            }}
          >
            <TextField
              label="Search Products"
              onChange={handleSearch}
              sx={{
                flex: 1,
                minWidth: 250,
              }}
            />

            <Select
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(
                  e.target.value
                )
              }
              displayEmpty
              sx={{ minWidth: 220 }}
            >
              <MenuItem value="">
                All Categories
              </MenuItem>

              {categories.map(
                (category) => (
                  <MenuItem
                    key={category}
                    value={category}
                  >
                    {category}
                  </MenuItem>
                )
              )}
            </Select>
          </Box>

          <Grid container spacing={3}>
            {filteredProducts.map(
              (product) => (
                <Grid
                  key={product.id}
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 3,
                  }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      borderRadius: 3,
                      transition: "0.3s",
                      "&:hover": {
                        transform:
                          "translateY(-6px)",
                        boxShadow: 8,
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="220"
                      image={
                        product.thumbnail
                      }
                      alt={product.title}
                    />

                    <CardContent>
                      <Typography
                        variant="h6"
                        gutterBottom
                      >
                        {product.title}
                      </Typography>

                      <Typography
                        color="primary"
                        fontWeight="bold"
                      >
                        ${product.price}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        Category:{" "}
                        {product.category}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                      >
                        Rating: ⭐{" "}
                        {product.rating}
                      </Typography>

                      <Link
                        href={`/products/${product.id}`}
                        style={{
                          textDecoration:
                            "none",
                        }}
                      >
                        <Button
                          fullWidth
                          variant="contained"
                        >
                          View Details
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </Grid>
              )
            )}
          </Grid>

          <Box
            sx={{
              display: "flex",
              justifyContent:
                "center",
              alignItems: "center",
              gap: 2,
              mt: 5,
            }}
          >
            <Button
              variant="outlined"
              onClick={() =>
                setPage((prev) =>
                  Math.max(
                    prev - 1,
                    1
                  )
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