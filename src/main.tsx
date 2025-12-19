import { createRouter } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"; // 1. Додали імпорт
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { routeTree } from "./routeTree.gen.ts";
import "./styles/tailwind.css";
import "./common/i18n";

const queryClient = new QueryClient();

const router = createRouter({
    routeTree,
    context: {
        queryClient, 
    },
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0, 
});

export type TanstackRouter = typeof router;

declare module "@tanstack/react-router" {
    interface Register {
        router: TanstackRouter;
    }
}

const rootElement = document.querySelector("#root") as Element;
if (!rootElement.innerHTML) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
        <React.StrictMode>
            {/* 4. Обгортаємо ваш App у провайдер */}
            <QueryClientProvider client={queryClient}>
                <React.Suspense fallback="loading">
                    <App router={router} />
                </React.Suspense>
            </QueryClientProvider>
        </React.StrictMode>
    );
}