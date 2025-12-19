import { createFileRoute } from "@tanstack/react-router";
import {SpecListPage} from "@/features/specialition/pages/SpecialitionListPage";

export const Route = createFileRoute("/specialition/")({
    component: SpecListPage,
});