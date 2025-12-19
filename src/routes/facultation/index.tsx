import { createFileRoute } from "@tanstack/react-router";
import {FacListPage} from "@/features/facultation/pages/FacultationListPage";

export const Route = createFileRoute("/facultation/")({
    component: FacListPage,
});