import { createFileRoute } from "@tanstack/react-router";
import { StudentCreatePage } from "@/features/student/pages/StudentCreatePage";

export const Route = createFileRoute("/student/new")({
    component: StudentCreatePage,
});