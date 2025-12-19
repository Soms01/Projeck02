import { createFileRoute } from "@tanstack/react-router";
import { CityCreatePage } from "@/features/city/pages/CityCreatePage";

export const Route = createFileRoute("/city/new")({
	component: CityCreatePage,
});