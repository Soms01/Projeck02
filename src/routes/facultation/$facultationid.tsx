import { createFileRoute } from "@tanstack/react-router";
import { FacEditPage } from "@/features/facultation/pages/FacultationEditPage";

export const Route = createFileRoute("/facultation/$facultationid")({
    component: FacEditPage,
});