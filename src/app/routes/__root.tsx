import { TanstackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { SWRConfig, type SWRConfiguration } from "swr";
import { NotFound } from "@/pages/NotFound";
import { getJson } from "@/shared/api";
import { AuthProvider } from "@/shared/lib/supabase";
import { ToastContainer, ToastProvider } from "@/shared/lib/toast";
import { Header } from "@/widgets/Header";

const swrConfig: SWRConfiguration = {
  fetcher: getJson,
  revalidateOnFocus: false,
  shouldRetryOnError: false,
};

export const Route = createRootRoute({
  notFoundComponent: NotFound,
  component: () => (
    <>
      <HeadContent />
      <AuthProvider>
        <ToastProvider>
          <SWRConfig value={swrConfig}>
            <div className="flex min-h-screen flex-col">
              <Header />
              <Outlet />
            </div>
            <ToastContainer />
            <TanstackDevtools
              config={{
                position: "bottom-left",
              }}
              plugins={[
                {
                  name: "Tanstack Router",
                  render: <TanStackRouterDevtoolsPanel />,
                },
              ]}
            />
          </SWRConfig>
        </ToastProvider>
      </AuthProvider>
    </>
  ),
});
