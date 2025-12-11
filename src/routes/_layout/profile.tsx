import { createFileRoute } from "@tanstack/react-router";
import { Profile } from "@/pages/Profile";

export const Route = createFileRoute("/_layout/profile")({
  component: Profile,
  head: () => ({
    meta: [
      {
        title: "Profile :: vibeshop",
      },
      {
        name: "description",
        content:
          "Manage your account settings and preferences at vibeshop. Update your profile information and preferences to keep your shopping experience personalized.",
      },
    ],
  }),
});
