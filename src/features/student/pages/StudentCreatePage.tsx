import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "@tanstack/react-router";
import type { JSX } from "react";
import { useCreateStudent } from "../api/student.api";

const StudentCreateSchema = z.object({
  fullName: z.string().min(5, "ПІБ має містити мінімум 5 символів"),
  specialitionId: z.coerce.number().min(1, "ID спеціальності обовʼязковий"),
});

type StudentCreateForm = z.input<typeof StudentCreateSchema>;

export function StudentCreatePage(): JSX.Element {
  const navigate = useNavigate();
  const createMutation = useCreateStudent();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<StudentCreateForm>({
    resolver: zodResolver(StudentCreateSchema),
  });

  const onSubmit: SubmitHandler<StudentCreateForm> = async (data) => {
    const payload = {
      fullname: data.fullName,
      specialitionId: Number (data.specialitionId),
    };

    try {
      await createMutation.mutateAsync(payload);
      void navigate({ to: "/student" });
    } catch (error) {
      console.error("Помилка створення студента:", error);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Реєстрація студента</h1>
      <p className="text-gray-600 text-sm">
        Створіть обліковий запис студента та прив'яжіть його до спеціальності.
      </p>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {/* ПІБ */}
        <div>
          <label className="block text-sm font-medium mb-1">ПІБ Студента</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            placeholder="Петренко Петро Петрович"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
          )}
        </div>

        {/* ID Спеціальності */}
        <div className="p-4 bg-gray-50 rounded border border-gray-200">
          <label className="block text-sm font-medium mb-1">ID Спеціальності</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            placeholder="Введіть ID спеціальності"
            {...register("specialitionId")}
          />
          {errors.specialitionId && (
            <p className="text-red-500 text-sm mt-1">{errors.specialitionId.message}</p>
          )}
          <p className="text-xs text-gray-500 mt-2">
            * Студент повинен навчатися на певній спеціальності (зв'язок з Specialition).
          </p>
        </div>

        {/* Кнопка */}
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded w-full transition-colors disabled:opacity-50"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Реєстрація..." : "Створити студента"}
        </button>
      </form>
    </div>
  );
}