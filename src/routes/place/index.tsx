import { createFileRoute } from "@tanstack/react-router";
import {PlaceListPage} from "@/features/place/pages/PlaceListPage";

export const Route = createFileRoute("/place/")({
    component: PlaceListPage,
});