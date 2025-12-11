import { TanstackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { SWRConfig, type SWRConfiguration } from "swr";
import { NotFound } from "@/pages/NotFound/NotFound";
import { getJson } from "@/utils";

import { Header } from "../components/Header";
import { ToastContainer } from "../components/ToastContainer";
import { AuthProvider } from "../contexts/AuthContext";
import { ToastProvider } from "../contexts/ToastContext";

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
