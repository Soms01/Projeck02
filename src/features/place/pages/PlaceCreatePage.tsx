import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "@tanstack/react-router";
import type { JSX } from "react";
import { useCreatePlace } from "../api/place.api";

const PlaceCreateSchema = z.object({
  name: z.string().min(1, "Назва місця обовʼязкова"),
  cityId: z.coerce.number().min(1, "ID міста обовʼязковий"),
  description: z.string().optional(),
  popularity: z.coerce.number().min(0).optional(),
});
type PlaceCreateForm = z.input<typeof PlaceCreateSchema>;

export function PlaceCreatePage(): JSX.Element {
  const navigate = useNavigate();
  const createMutation = useCreatePlace();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PlaceCreateForm>({
    resolver: zodResolver(PlaceCreateSchema),
    defaultValues: {
      popularity: 0,
      description: "",
    },
  });

  const onSubmit: SubmitHandler<PlaceCreateForm> = async (data) => {
    const payload = {
      name: data.name,
      description: data.description,
      popularity: Number(data.popularity),
      cityId: Number(data.cityId) 
    };

    console.log("Payload:", payload);

    try {
      // @ts-ignore
      await createMutation.mutateAsync(payload);
      void navigate({ to: "/place" });
    } catch (error) {
      console.error("Помилка:", error);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Додати місце практики</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {/* Назва */}
        <div>
          <label className="block text-sm font-medium mb-1">Назва підприємства/місця</label>
          <input
            className="border p-2 w-full rounded"
            type="text"
            placeholder="Напр. ТОВ 'СофтСерв'"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* ID Міста */}
        <div>
          <label className="block text-sm font-medium mb-1">ID Міста</label>
          <input
            className="border p-2 w-full rounded"
            type="number"
            placeholder="Введіть ID міста"
            {...register("cityId")}
          />
          {errors.cityId && (
            <p className="text-red-500 text-sm mt-1">{errors.cityId.message}</p>
          )}
          <p className="text-xs text-gray-500 mt-1">
            * У майбутньому тут можна зробити випадаючий список міст
          </p>
        </div>

        {/* Опис (Textarea) */}
        <div>
          <label className="block text-sm font-medium mb-1">Опис (необов'язково)</label>
          <textarea
            className="border p-2 w-full rounded h-24 resize-none"
            placeholder="Короткий опис діяльності..."
            {...register("description")}
          />
        </div>

        {/* Популярність */}
        <div>
          <label className="block text-sm font-medium mb-1">Популярність (рейтинг)</label>
          <input
            className="border p-2 w-full rounded"
            type="number"
            min="0"
            {...register("popularity")}
          />
        </div>

        {/* Кнопка */}
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded w-full transition-colors"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Створення..." : "Створити місце практики"}
        </button>
      </form>
    </div>
  );
}