import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "@tanstack/react-router";
import type { JSX } from "react";

import { useCreateSpec } from "../api/specialition.api";


const SpecialitionCreateSchema = z.object({
  name: z.string().min(2, "Назва спеціальності обовʼязкова"),
  code: z.string().min(1, "Код спеціальності обовʼязковий"), 
  facultationId: z.coerce.number().min(1, "ID факультету обовʼязковий"),
});

type SpecialitionCreateForm = z.input<typeof SpecialitionCreateSchema>;

export function SpecCreatePage(): JSX.Element {
  const navigate = useNavigate();
  const createMutation = useCreateSpec();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SpecialitionCreateForm>({
    resolver: zodResolver(SpecialitionCreateSchema),
  });

  const onSubmit: SubmitHandler<SpecialitionCreateForm> = async (data) => {
    const payload = {
      name: data.name,
      code: data.code,
      facultationId: Number(data.facultationId), 
    };

    console.log("Payload:", payload);

    try {
      // @ts-ignore
      await createMutation.mutateAsync(payload);
      void navigate({ to: "/specialition" });
    } catch (error) {
      console.error("Помилка створення спеціальності:", error);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Додати спеціальність</h1>
      <p className="text-gray-600 text-sm">
        Введіть назву, код та ID факультету, до якого належить спеціальність.
      </p>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {/* Назва */}
        <div>
          <label className="block text-sm font-medium mb-1">Назва спеціальності</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            placeholder="Напр. Інженерія програмного забезпечення"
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
            placeholder="Напр. 121"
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
            placeholder="Введіть ID факультету"
            {...register("facultationId")}
          />
          {errors.facultationId && (
            <p className="text-red-500 text-sm mt-1">{errors.facultationId.message}</p>
          )}
          <p className="text-xs text-gray-500 mt-2">
            * Спеціальність має бути прив'язана до існуючого факультету.
          </p>
        </div>

        {/* Кнопка */}
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded w-full transition-colors disabled:opacity-50"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Створення..." : "Створити спеціальність"}
        </button>
      </form>
    </div>
  );
}