import { createFileRoute } from "@tanstack/react-router";
import { Login } from "@/pages/Login";
import { NotFound } from "@/pages/NotFound/NotFound";

export const Route = createFileRoute("/login")({
  notFoundComponent: NotFound,
  component: Login,
  head: () => ({
    meta: [
      {
        title: "Login :: vibeshop",
      },
      {
        name: "description",
        content:
          "Login to your account and start shopping at vibeshop. Easy, fast, and secure login process.",
      },
    ],
  }),
});
