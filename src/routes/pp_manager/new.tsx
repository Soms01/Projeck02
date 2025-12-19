import { createFileRoute } from "@tanstack/react-router";
import { ManagerCreatePage } from "@/features/pp_manager/pages/PP_managerCreatePage";

export const Route = createFileRoute("/pp_manager/new")({
    component: ManagerCreatePage,
});