import { createFileRoute } from "@tanstack/react-router";
import {RatingListPage} from "@/features/pp_rating/pages/PP_ratingListPage";

export const Route = createFileRoute("/pp_rating/")({
    component: RatingListPage,
});