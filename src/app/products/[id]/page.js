"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";

import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Container,
} from "@mui/material";

import useProductStore from "@/store/productStore";

export default function ProductDetailPage({
  params,
}) {
  const resolvedParams = use(params);

  const { fetchProductById } =
    useProductStore();

  const [product, setProduct] =
    useState(null);

  useEffect(() => {
    const getProduct = async () => {
      const data =
        await fetchProductById(
          resolvedParams.id
        );

      setProduct(data);
    };

    getProduct();
  }, [
    resolvedParams.id,
    fetchProductById,
  ]);

  if (!product) {
    return (
      <Typography
        variant="h5"
        sx={{ textAlign: "center", mt: 5 }}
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
            overflow: "hidden",
            boxShadow: 6,
          }}
        >
          <CardMedia
            component="img"
            height="400"
            image={product.thumbnail}
            alt={product.title}
          />

          <CardContent sx={{ p: 4 }}>
            
            {product.images?.map((img) => (
  <img
    key={img}
    src={img}
    alt={product.title}
    width="120"
  />
))}
            <Typography
              variant="h4"
              gutterBottom
            >
              {product.title}
            </Typography>

            <Typography
              variant="h5"
              color="primary"
              fontWeight="bold"
              gutterBottom
            >
              ${product.price}
            </Typography>

            <Typography
              variant="body1"
              sx={{ mb: 1 }}
            >
              <strong>Category:</strong>{" "}
              {product.category}
            </Typography>

            <Typography
              variant="body1"
              sx={{ mb: 1 }}
            >
              <strong>Rating:</strong> ⭐{" "}
              {product.rating}
            </Typography>

            <Typography
              variant="body1"
              sx={{ mb: 3 }}
            >
              <strong>Brand:</strong>{" "}
              {product.brand}
            </Typography>

            <Typography
              variant="h6"
              gutterBottom
            >
              Description
            </Typography>

            <Typography
              color="text.secondary"
                sx={{ mb: 3 }}

            >
              {product.description}
            </Typography>

            <Link
              href="/products"
              style={{
                textDecoration: "none",
              }}
            >
              <Button
                variant="contained"
                size="large"
              >
                ← Back to Products
              </Button>
            </Link>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}