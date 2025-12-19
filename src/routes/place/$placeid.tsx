import { createFileRoute } from "@tanstack/react-router";
import { PlaceEditPage } from "@/features/place/pages/PlaceEditPage";

export const Route = createFileRoute("/place/$placeid")({
    component: PlaceEditPage,
});