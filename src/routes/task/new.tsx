import { createFileRoute } from "@tanstack/react-router";
import { TaskCreatePage } from "@/features/task/pages/TaskCreatePage";

export const Route = createFileRoute("/task/new")({
    component: TaskCreatePage,
});