import { createFileRoute } from "@tanstack/react-router";
import {ManagerListPage} from "@/features/pp_manager/pages/PP_managerListPage";

export const Route = createFileRoute("/pp_manager/")({
    component: ManagerListPage,
});