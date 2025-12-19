import { createFileRoute } from "@tanstack/react-router";
import { ManagerEditPage } from "@/features/un_manager/pages/Un_managerEditPage";

export const Route = createFileRoute("/un_manager/$un_managerid")({
    component: ManagerEditPage,
});