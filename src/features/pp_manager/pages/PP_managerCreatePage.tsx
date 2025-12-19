import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "@tanstack/react-router";
import type { JSX } from "react";
import { useCreateManager } from "../api/pp_manager.api";

const ManagerCreateSchema = z.object({
  fullname: z.string().min(2, "ПІБ обовʼязкове"),
  placeId: z.coerce.number().min(1, "ID місця практики обовʼязковий"),
});

type ManagerCreateForm = z.input<typeof ManagerCreateSchema>;

export function ManagerCreatePage(): JSX.Element {
  const navigate = useNavigate();
  const createMutation = useCreateManager();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ManagerCreateForm>({
    resolver: zodResolver(ManagerCreateSchema),
  });

  const onSubmit: SubmitHandler<ManagerCreateForm> = async (data) => {
    const payload = {
      fullname: data.fullname,
      practicePlaceId: Number(data.placeId),
    };

    console.log("Відправляємо:", payload);

    try {
      // @ts-ignore
      await createMutation.mutateAsync(payload);
      void navigate({ to: "/pp_manager" });
    } catch (error) {
      console.error("Помилка створення менеджера:", error);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Додати керівника від підприємства</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* ПІБ */}
        <div>
          <label className="block text-sm font-medium mb-1">ПІБ Керівника</label>
          <input
            className="border p-2 w-full rounded"
            type="text"
            placeholder="Іванов Іван Іванович"
            {...register("fullname")}
          />
          {errors.fullname && <p className="text-red-500 text-sm">{errors.fullname.message}</p>}
        </div>

        {/* ID Місця */}
        <div>
          <label className="block text-sm font-medium mb-1">ID Місця практики</label>
          <input
            className="border p-2 w-full rounded"
            type="number"
            placeholder="Введіть ID існуючого місця"
            {...register("placeId")}
          />
          {errors.placeId && <p className="text-red-500 text-sm">{errors.placeId.message}</p>}
          <p className="text-xs text-gray-500 mt-1">
             * ID має існувати в базі місць практики
          </p>
        </div>

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded w-full transition-colors"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Створення..." : "Створити керівника"}
        </button>
      </form>
    </div>
  );
}