import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "@tanstack/react-router";
import type { JSX } from "react";

import { useCreateCity } from "../api/city.api";

const CityCreateSchema = z.object({
  name: z.string().min(1, "Назва міста обовʼязкова").max(100, "Назва занадто довга"),
});

type CityCreateForm = z.input<typeof CityCreateSchema>;

export function CityCreatePage(): JSX.Element {
  const navigate = useNavigate();
  const createMutation = useCreateCity();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CityCreateForm>({
    resolver: zodResolver(CityCreateSchema),
  });

  const onSubmit: SubmitHandler<CityCreateForm> = async (data) => {
    try {
      await createMutation.mutateAsync({ name: data.name });

      void navigate({ to: "/city" });
    } catch (error) {
      console.error("Помилка створення міста:", error);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Додати нове місто</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {/* Поле Назва */}
        <div>
          <label className="block text-sm font-medium mb-1">Назва міста</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            placeholder="Введіть назву міста (напр. Київ)"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Кнопка */}
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded w-full transition-colors disabled:opacity-50"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Збереження..." : "Створити місто"}
        </button>
      </form>
    </div>
  );
}