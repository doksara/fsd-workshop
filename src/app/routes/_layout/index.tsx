import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/pages/Home";

export const Route = createFileRoute("/_layout/")({
  component: Home,
  head: () => ({
    meta: [
      {
        title: "Home :: vibeshop",
      },
      {
        name: "description",
        content:
          "A modern e-commerce application built with TanStack Router, React, and Supabase. Shop the latest products with style and vibes.",
      },
    ],
  }),
});
