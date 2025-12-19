import { createFileRoute } from "@tanstack/react-router";
import { TaskEditPage } from "@/features/task/pages/TaskEditPage";

export const Route = createFileRoute("/task/$taskid")({
    component: TaskEditPage,
});