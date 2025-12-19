import { createFileRoute } from "@tanstack/react-router";
import { CityEditPage } from "@/features/city/pages/CityEditPage";

export const Route = createFileRoute("/city/$cityid")({
	component: CityEditPage,
});