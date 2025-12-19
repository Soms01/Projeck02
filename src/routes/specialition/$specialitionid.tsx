import { createFileRoute } from "@tanstack/react-router";
import { SpecEditPage } from "@/features/specialition/pages/SpecialitionEditPage";

export const Route = createFileRoute("/specialition/$specialitionid")({
    component: SpecEditPage,
});