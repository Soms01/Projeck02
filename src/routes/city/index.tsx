import { createFileRoute } from "@tanstack/react-router";
import {CityListPage} from "@/features/city/pages/CityListPage";

export const Route = createFileRoute("/city/")({
	component: CityListPage,
});