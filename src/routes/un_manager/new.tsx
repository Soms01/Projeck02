import { createFileRoute } from "@tanstack/react-router";
import { ManagerCreatePage } from "@/features/un_manager/pages/Un_managerCreatePage";

export const Route = createFileRoute("/un_manager/new")({
    component: ManagerCreatePage,
});