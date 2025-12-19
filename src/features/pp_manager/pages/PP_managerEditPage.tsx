import { useEffect } from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";
import { useManager, useUpdateManager } from "../api/pp_manager.api";

const PpManagerEditSchema = z.object({
  fullname: z.string().min(5, "ПІБ має містити мінімум 5 символів"),
  placeId: z.coerce.number().min(1, "ID місця практики обовʼязковий"),
});

type PpManagerEditForm = z.input<typeof PpManagerEditSchema>;

export function ManagerEditPage(): JSX.Element {
  const { pp_managerid } = useParams({ from: "/pp_manager/$pp_managerid" });
  const navigate = useNavigate();
  const pp_managerIdNumber = Number(pp_managerid);

  const { data: manager, isLoading } = useManager(pp_managerIdNumber);
  const updateMutation = useUpdateManager();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PpManagerEditForm>({
    resolver: zodResolver(PpManagerEditSchema),
  });
  useEffect(() => {
    if (manager) {
      const loadedFullname =manager.full_name || "";
      const loadedPlaceId = manager.place_id || 0;

      reset({
        fullname: loadedFullname,
        placeId: Number(loadedPlaceId),
      });
    }
  }, [manager, reset]);

  const onSubmit: SubmitHandler<PpManagerEditForm> = async (data) => {
    const payload = {
      id: pp_managerIdNumber,
      data: {
        fullname: data.fullname,
        practicePlaceId: Number(data.placeId),
      },
    };

    console.log("Payload on Frontend:", payload);

    try {
      await updateMutation.mutateAsync(payload as any);
      void navigate({ to: "/pp_manager" });
    } catch (error) {
      console.error("Помилка оновлення:", error);
      alert("Не вдалося оновити. Перевірте консоль.");
    }
  };

  if (isLoading) return <div className="p-6">Завантаження...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Редагувати керівника (КПМП) #{pp_managerid}</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* ПІБ */}
        <div>
          <label className="block text-sm font-medium mb-1">ПІБ Керівника</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            {...register("fullname")}
          />
          {errors.fullname && (
            <p className="text-red-500 text-sm mt-1">{errors.fullname.message}</p>
          )}
        </div>

        {/* ID Місця практики */}
        <div className="p-4 bg-gray-50 rounded border border-gray-200">
          <label className="block text-sm font-medium mb-1">ID Місця практики</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            {...register("placeId")}
          />
          {errors.placeId && (
            <p className="text-red-500 text-sm mt-1">{errors.placeId.message}</p>
          )}
        </div>

        <div className="flex gap-2 pt-2">
            <button
                type="button"
                onClick={() => navigate({ to: "/pp_manager" })}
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

