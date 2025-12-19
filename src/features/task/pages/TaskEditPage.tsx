import { useEffect } from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";
import { useTask, useUpdateTask } from "../api/task.api";

const TaskEditSchema = z.object({
  name: z.string().min(3, "Назва задачі має бути змістовною"),
  rating: z.coerce.number().min(0, "Мінімум 0").max(100, "Оцінка максимум 100").optional().or(z.literal("")),
  
  applicationId: z.coerce.number().min(1, "ID заявки обовʼязковий"),
});

type TaskEditForm = z.input<typeof TaskEditSchema>;

export function TaskEditPage(): JSX.Element {
  const { taskid } = useParams({ from: "/task/$taskid" });
  const navigate = useNavigate();
  const taskIdNumber = Number(taskid);
  
  const { data: task, isLoading } = useTask(taskIdNumber);
  const updateMutation = useUpdateTask();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TaskEditForm>({
    resolver: zodResolver(TaskEditSchema),
  });
  useEffect(() => {
    if (task) {
      reset({
        name: task.name,
        rating: (task.rating !== null && task.rating !== undefined) ? task.rating : "",
        applicationId: task.applicationId, 
      });
    }
  }, [task, reset]);

  const onSubmit: SubmitHandler<TaskEditForm> = async (data) => {
    const payload = {
      id: taskIdNumber,
      data: {
        name: data.name,
        rating: data.rating === "" ? undefined : Number(data.rating),
        
        applicationId: Number(data.applicationId),
      },
    };

    console.log("Task Update Payload:", payload);

    try {
      // @ts-ignore
      await updateMutation.mutateAsync(payload);
      void navigate({ to: "/task" });
    } catch (error) {
      console.error("Помилка оновлення задачі:", error);
    }
  };

  if (isLoading) return <div className="p-6">Завантаження...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Редагувати задачу #{taskid}</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* ID Application */}
        <div className="p-4 bg-gray-50 rounded border border-gray-200">
          <label className="block text-sm font-medium mb-1">ID Заявки</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            {...register("applicationId")}
          />
           {errors.applicationId && (
            <p className="text-red-500 text-sm mt-1">{errors.applicationId.message}</p>
          )}
          <p className="text-xs text-gray-500 mt-1">
             Прив'язано до заявки ID: {task?.applicationId || "—"}
          </p>
        </div>

        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Назва задачі</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Rating */}
        <div className="p-4 bg-green-50 border border-green-200 rounded">
          <label className="block text-sm font-medium mb-1 text-green-800">Оцінка (Rating)</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-green-500 outline-none bg-white"
            type="number"
            placeholder="Ще не оцінено"
            min="0"
            max="100"
            {...register("rating")}
          />
          {errors.rating && (
            <p className="text-red-500 text-sm mt-1">{errors.rating.message}</p>
          )}
          <p className="text-xs text-green-700 mt-1">
            Залиште пустим, якщо завдання ще в процесі виконання.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-2">
            <button
                type="button"
                onClick={() => navigate({ to: "/task" })}
                className="bg-gray-300 hover:bg-gray-400 text-black font-medium px-4 py-2 rounded transition-colors"
            >
                Скасувати
            </button>
            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded flex-1 transition-colors"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Збереження..." : "Оновити задачу"}
            </button>
        </div>
      </form>
    </div>
  );
}