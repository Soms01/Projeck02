import { createFileRoute } from "@tanstack/react-router";
import { ManagerEditPage } from "@/features/pp_manager/pages/PP_managerEditPage";

export const Route = createFileRoute("/pp_manager/$pp_managerid")({
    component: ManagerEditPage,
});