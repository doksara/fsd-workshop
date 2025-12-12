import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Footer } from "@/widgets/Footer";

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
