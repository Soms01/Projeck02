import { useEffect } from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";
import { useSpec, useUpdateSpec } from "../api/specialition.api";

const SpecialitionEditSchema = z.object({
  name: z.string().min(2, "Назва спеціальності обовʼязкова"),
  code: z.string().min(1, "Код спеціальності обовʼязковий"),
  facultationId: z.coerce.number().min(1, "ID факультету обовʼязковий"),
});

type SpecialitionEditForm = z.input<typeof SpecialitionEditSchema>;

export function SpecEditPage(): JSX.Element {

  const { specialitionid } = useParams({ from: "/specialition/$specialitionid" });
  const navigate = useNavigate();
  const specIdNumber = Number(specialitionid);
  const { data: specialition, isLoading } = useSpec(specIdNumber);
  const updateMutation = useUpdateSpec();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SpecialitionEditForm>({
    resolver: zodResolver(SpecialitionEditSchema),
  });

  useEffect(() => {
    if (specialition) {
      reset({
        name: specialition.name,
        code: specialition.code,
        facultationId: Number(specialition.facultation_id),
      });
    }
  }, [specialition, reset]);

  const onSubmit: SubmitHandler<SpecialitionEditForm> = async (data) => {
    const payload = {
      id: specIdNumber,
      data: {
        name: data.name,
        code: data.code,
        facultation_id: Number(data.facultationId),
      },
    };

    try {
      await updateMutation.mutateAsync(payload);
      void navigate({ to: "/specialition" });
    } catch (error) {
      console.error("Помилка оновлення спеціальності:", error);
    }
  };

  if (isLoading) return <div className="p-6">Завантаження...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Редагувати спеціальність #{specialitionid}</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* Назва */}
        <div>
          <label className="block text-sm font-medium mb-1">Назва спеціальності</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Код */}
        <div>
          <label className="block text-sm font-medium mb-1">Код спеціальності</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            {...register("code")}
          />
          {errors.code && (
            <p className="text-red-500 text-sm mt-1">{errors.code.message}</p>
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
          
          <p className="text-xs text-gray-500 mt-1">
             Поточний факультет ID: {specialition?.facultation_id}
          </p>
        </div>

        {/* Кнопки */}
        <div className="flex gap-2 pt-2">
            <button
                type="button"
                onClick={() => navigate({ to: "/specialition" })}
                className="bg-gray-300 hover:bg-gray-400 text-black font-medium px-4 py-2 rounded transition-colors"
            >
                Скасувати
            </button>
            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded flex-1 transition-colors"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Збереження..." : "Оновити спеціальність"}
            </button>
        </div>
      </form>
    </div>
  );
}