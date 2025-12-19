import { createFileRoute } from "@tanstack/react-router";
import { PlaceCreatePage } from "@/features/place/pages/PlaceCreatePage";

export const Route = createFileRoute("/place/new")({
    component: PlaceCreatePage,
});