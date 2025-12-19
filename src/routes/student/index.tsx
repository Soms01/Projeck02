import { createFileRoute } from "@tanstack/react-router";
import {StudentListPage} from "@/features/student/pages/StudentListPage";

export const Route = createFileRoute("/student/")({
    component: StudentListPage,
});