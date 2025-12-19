import { useEffect } from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";

// Імпорти API
import { useStudent, useUpdateStudent } from "../api/student.api";

// 1. Схема редагування
const StudentEditSchema = z.object({
  fullName: z.string().min(5, "ПІБ має містити мінімум 5 символів"),
  specialitionId: z.coerce.number().min(1, "ID спеціальності обовʼязковий"),
  password: z.string().min(6, "Новий пароль має бути мінімум 6 символів").optional().or(z.literal("")),
});

type StudentEditForm = z.input<typeof StudentEditSchema>;

export function StudentEditPage(): JSX.Element {
  const { studentid } = useParams({ from: "/student/$studentid" });
  const navigate = useNavigate();
  const studentIdNumber = Number(studentid);

  const { data: student, isLoading } = useStudent(studentIdNumber);
  const updateMutation = useUpdateStudent();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<StudentEditForm>({
    resolver: zodResolver(StudentEditSchema),
  });

  useEffect(() => {
    if (student) {
      reset({
        fullName: student.fullname,
        specialitionId: Number(student.specialitionId|| 0),
        password: "", 
      });
    }
  }, [student, reset]);

  const onSubmit: SubmitHandler<StudentEditForm> = async (data) => {
    const payload = {
      id: studentIdNumber,
      data: {
        fullname: data.fullName, 
        specialitionId: Number(data.specialitionId),
      },
    };

    console.log("Sending Payload:", payload);

    try {
      await updateMutation.mutateAsync(payload as any);
      void navigate({ to: "/student" });
    } catch (error) {
      console.error("Помилка оновлення студента:", error);
    }
  };

  if (isLoading) return <div className="p-6">Завантаження...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Редагувати студента #{studentid}</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* ПІБ */}
        <div>
          <label className="block text-sm font-medium mb-1">ПІБ Студента</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
          )}
        </div>

        {/* Спеціальність */}
        <div>
          <label className="block text-sm font-medium mb-1">ID Спеціальності</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            {...register("specialitionId")}
          />
          {errors.specialitionId && (
            <p className="text-red-500 text-sm mt-1">{errors.specialitionId.message}</p>
          )}
          
          <p className="text-xs text-gray-500 mt-1">
             {/* Безпечне відображення */}
             Поточні дані: ID={student?.specialitionId}
          </p>
        </div>

        <div className="flex gap-2 pt-2">
            <button
                type="button"
                onClick={() => navigate({ to: "/student" })}
                className="bg-gray-300 hover:bg-gray-400 text-black font-medium px-4 py-2 rounded transition-colors"
            >
                Скасувати
            </button>
            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded flex-1 transition-colors"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Збереження..." : "Оновити студента"}
            </button>
        </div>
      </form>
    </div>
  );
}