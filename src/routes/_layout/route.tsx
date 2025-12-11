import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/_layout")({
  component: PathlessLayoutComponent,
});

function PathlessLayoutComponent() {
  return (
    <>
      <Outlet />
      <Footer />
    </>
  );
}
