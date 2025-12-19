import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "@tanstack/react-router";
import type { JSX } from "react";

import { useCreateManager } from "../api/un_manager.api";

const UnManagerCreateSchema = z.object({
  fullName: z.string().min(5, "ПІБ має містити мінімум 5 символів"),
  facultationId: z.coerce.number().min(1, "ID факультету/спеціальності обовʼязковий"),
});

type UnManagerCreateForm = z.input<typeof UnManagerCreateSchema>;

export function ManagerCreatePage(): JSX.Element {
  const navigate = useNavigate();
  const createMutation = useCreateManager();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UnManagerCreateForm>({
    resolver: zodResolver(UnManagerCreateSchema),
  });

  const onSubmit: SubmitHandler<UnManagerCreateForm> = async (data) => {
    const payload = {

      fullname: data.fullName,
      facultationId: Number(data.facultationId), 
    };

    console.log("Payload:", payload);

    try {
      // @ts-ignore
      await createMutation.mutateAsync(payload);
      void navigate({ to: "/un_manager" });
    } catch (error) {
      console.error("Помилка створення менеджера (КПУ):", error);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Реєстрація керівника (КПУ)</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {/* ПІБ */}
        <div>
          <label className="block text-sm font-medium mb-1">ПІБ Керівника</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            {...register("fullName")}
          />
          {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
        </div>

        {/* ID (Факультету чи Спеціальності - як просить валідатор) */}
        <div className="p-4 bg-gray-50 rounded border border-gray-200">
          <label className="block text-sm font-medium mb-1">ID Факультету / Спеціальності</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            {...register("facultationId")}
          />
          {errors.facultationId && <p className="text-red-500 text-sm mt-1">{errors.facultationId.message}</p>}
          <p className="text-xs text-gray-500 mt-2">
            * Введіть ID (згідно з вимогою сервера: facultationId)
          </p>
        </div>

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded w-full transition-colors disabled:opacity-50"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Реєстрація..." : "Створити керівника"}
        </button>
      </form>
    </div>
  );
}