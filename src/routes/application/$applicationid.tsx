import { createFileRoute } from "@tanstack/react-router";
import { ApplicationEditPage } from "@/features/application/pages/ApplicataionEditPage";

export const Route = createFileRoute("/application/$applicationid")({
    component: ApplicationEditPage,
});