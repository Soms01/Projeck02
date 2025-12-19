import { useEffect } from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";
import { useManager, useUpdateManager } from "../api/un_manager.api";

const UnManagerEditSchema = z.object({
  fullName: z.string().min(5, "ПІБ має містити мінімум 5 символів"),
  facultationId: z.coerce.number().min(1, "ID факультету обовʼязковий"),
});

type UnManagerEditForm = z.input<typeof UnManagerEditSchema>;

export function ManagerEditPage(): JSX.Element {
  const { un_managerid } = useParams({ from: "/un_manager/$un_managerid" });
  const navigate = useNavigate();
  const managerId = Number(un_managerid);
  const { data: manager, isLoading } = useManager(managerId);
  const updateMutation = useUpdateManager();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UnManagerEditForm>({
    resolver: zodResolver(UnManagerEditSchema),
  });
  useEffect(() => {
    if (manager) {
      reset({
        fullName: manager.full_name,
        facultationId: Number(manager.facultation_id),
      });
    }
  }, [manager, reset]);

  const onSubmit: SubmitHandler<UnManagerEditForm> = async (data) => {
    const payload = {
      id: managerId,
      data: {
        fullName: data.fullName, 
        facultationId: Number(data.facultationId),
      },
    };

    console.log("Sending Payload:", payload);

    try {
      await updateMutation.mutateAsync(payload as any);
      void navigate({ to: "/un_manager" });
    } catch (error) {
      console.error("Помилка оновлення керівника (КПУ):", error);
    }
  };

  if (isLoading) return <div className="p-6">Завантаження...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Редагувати керівника (КПУ) #{un_managerid}</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* ПІБ */}
        <div>
          <label className="block text-sm font-medium mb-1">ПІБ Керівника</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
          )}
        </div>

        {/* ID Факультету */}
        <div className="p-4 bg-gray-50 rounded border border-gray-200">
          <label className="block text-sm font-medium mb-1">ID Факультету</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            {...register("facultationId")}
          />
          {errors.facultationId && (
            <p className="text-red-500 text-sm mt-1">{errors.facultationId.message}</p>
          )}
          
          {/* Щоб уникнути помилки TS, перевіряємо чи поле існує в типах, або просто виводимо ID */}
          <p className="text-xs text-gray-500 mt-1">
             Поточний факультет ID: {manager?.facultation_id} {manager?.facultation_name ? ` (${manager.facultation_name})` : ""}
             {/* Додайте facultation_name?: string у типи, щоб розкоментувати рядок нижче */} 
          </p>
        </div>

        <div className="flex gap-2 pt-2">
            <button
                type="button"
                onClick={() => navigate({ to: "/un_manager" })}
                className="bg-gray-300 hover:bg-gray-400 text-black font-medium px-4 py-2 rounded transition-colors"
            >
                Скасувати
            </button>
            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded flex-1 transition-colors"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Збереження..." : "Оновити керівника"}
            </button>
        </div>
      </form>
    </div>
  );
}