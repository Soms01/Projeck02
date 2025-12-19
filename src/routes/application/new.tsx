import { createFileRoute } from "@tanstack/react-router";
import { ApplicationCreatePage } from "@/features/application/pages/ApplicationCreatePage";

export const Route = createFileRoute("/application/new")({
    component: ApplicationCreatePage,
});