import { createFileRoute } from "@tanstack/react-router";
import {ApplicationListPage} from "@/features/application/pages/ApplicationListPage";

export const Route = createFileRoute("/application/")({
    component: ApplicationListPage,
});