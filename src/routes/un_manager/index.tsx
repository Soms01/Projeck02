import { createFileRoute } from "@tanstack/react-router";
import {ManagerListPage} from "@/features/un_manager/pages/Un_managerListPage";

export const Route = createFileRoute("/un_manager/")({
    component: ManagerListPage,
});