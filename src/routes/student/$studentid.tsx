import { createFileRoute } from "@tanstack/react-router";
import { StudentEditPage } from "@/features/student/pages/StudentEditPage";

export const Route = createFileRoute("/student/$studentid")({
    component: StudentEditPage,
});