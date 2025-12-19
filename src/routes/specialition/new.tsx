import { createFileRoute } from "@tanstack/react-router";
import { SpecCreatePage } from "@/features/specialition/pages/SpecialitionCreatePage";

export const Route = createFileRoute("/specialition/new")({
    component: SpecCreatePage,
});