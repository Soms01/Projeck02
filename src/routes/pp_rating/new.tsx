import { createFileRoute } from "@tanstack/react-router";
import { RatingCreatePage } from "@/features/pp_rating/pages/PP_ratingCreatePage";

export const Route = createFileRoute("/pp_rating/new")({
    component: RatingCreatePage,
});