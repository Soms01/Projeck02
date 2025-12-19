import { createFileRoute } from "@tanstack/react-router";
import { RatingEditPage } from "@/features/pp_rating/pages/PP_ratingEditPage";

export const Route = createFileRoute("/pp_rating/$pp_ratingid")({
    component: RatingEditPage,
});