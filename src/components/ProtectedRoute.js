"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/authStore";

export default function ProtectedRoute({
  children,
}) {
  const router = useRouter();

  const token = useAuthStore(
    (state) => state.token
  );

  useEffect(() => {
    if (!token) {
      router.push("/login");
    }
  }, [token, router]);

  if (!token) {
    return <h2>Redirecting...</h2>;
  }

  return children;
}