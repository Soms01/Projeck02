import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { QueryClient } from "@tanstack/react-query";
import type { JSX } from "react";

// 1. Описуємо, що наш роутер очікує queryClient в контексті
interface MyRouterContext {
  queryClient: QueryClient;
}

// 2. Використовуємо createRootRouteWithContext замість звичайного createRootRoute
export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: RootComponent,
});

function RootComponent(): JSX.Element {
  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Outlet />
      </div>

      {/* Інструменти розробника для React Query */}
      <ReactQueryDevtools buttonPosition="bottom-right" initialIsOpen={false} />
      
      {/* Інструменти розробника для Router (дуже корисні!) */}
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
}