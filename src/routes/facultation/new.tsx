import { createFileRoute } from "@tanstack/react-router";
import { FacCreatePage } from "@/features/facultation/pages/FacultationCreatePage";

export const Route = createFileRoute("/facultation/new")({
    component: FacCreatePage,
});