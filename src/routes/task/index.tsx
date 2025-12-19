import { createFileRoute } from "@tanstack/react-router";
import {TaskListPage} from "@/features/task/pages/TaskListPage";

export const Route = createFileRoute("/task/")({
    component: TaskListPage,
});