import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "@tanstack/react-router";
import type { JSX } from "react";

import { useCreateTask } from "../api/task.api";

const TaskCreateSchema = z.object({
  applicationId: z.coerce.number().min(1, "ID заявки обовʼязковий"),
  name: z.string().min(3, "Назва задачі має бути змістовною"),
  rating: z.coerce.number().min(1).max(100).optional(),
});

type TaskCreateForm = z.input<typeof TaskCreateSchema>;

export function TaskCreatePage(): JSX.Element {
  const navigate = useNavigate();
  const createMutation = useCreateTask();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TaskCreateForm>({
    resolver: zodResolver(TaskCreateSchema),
    defaultValues: {
        rating: 0
    }
  });

  const onSubmit: SubmitHandler<TaskCreateForm> = async (data) => {
    const payload = {
      applicationId: Number(data.applicationId),
      name: data.name,
      rating: Number(data.rating || 0),
    };

    console.log("Task Payload:", payload);

    try {
      // @ts-ignore
      await createMutation.mutateAsync(payload);
      void navigate({ to: "/task" });
    } catch (error) {
      console.error("Помилка створення задачі:", error);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Створити задачу</h1>
      <p className="text-gray-600 text-sm">
        Додайте нове завдання для студента в рамках його заявки на практику.
      </p>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* ID Application */}
        <div className="p-4 bg-gray-50 rounded border border-gray-200">
          <label className="block text-sm font-medium mb-1">ID Заявки (Application)</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            placeholder="Введіть ID заявки"
            {...register("applicationId")}
          />
          {errors.applicationId && (
            <p className="text-red-500 text-sm mt-1">{errors.applicationId.message}</p>
          )}
          <p className="text-xs text-gray-500 mt-2">
            * Задача повинна бути прив'язана до існуючої заявки.
          </p>
        </div>

        {/* Task Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Назва задачі</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            placeholder="Напр. Ознайомлення з технікою безпеки"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Rating (Optional field for creation) */}
        <div>
          <label className="block text-sm font-medium mb-1">Початкова оцінка (Optional)</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            placeholder="0"
            {...register("rating")}
          />
           <p className="text-xs text-gray-500 mt-1">
            За замовчуванням 0.
          </p>
        </div>

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded w-full transition-colors disabled:opacity-50"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Створення..." : "Додати задачу"}
        </button>
      </form>
    </div>
  );
}