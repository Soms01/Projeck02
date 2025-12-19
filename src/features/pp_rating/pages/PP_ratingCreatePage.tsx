import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "@tanstack/react-router";
import type { JSX } from "react";

import { useCreateRating } from "../api/pp_rating.api";

const RatingCreateSchema = z.object({
  studentId: z.coerce.number().min(1, "ID студента обовʼязковий"),
  practicePlaceId: z.coerce.number().min(1, "ID місця практики обовʼязковий"),
  rating: z.coerce.number().min(1, "Мінімальна оцінка 1").max(5, "Максимальна оцінка 5"),
});

type RatingCreateForm = z.input<typeof RatingCreateSchema>;

export function RatingCreatePage(): JSX.Element {
  const navigate = useNavigate();
  const createMutation = useCreateRating();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RatingCreateForm>({
    resolver: zodResolver(RatingCreateSchema),
    defaultValues: {
      rating: 5,
    },
  });

  const onSubmit: SubmitHandler<RatingCreateForm> = async (data) => {
    const payload = {
      studentId: Number(data.studentId),
      practicePlaceId: Number(data.practicePlaceId),
      rating: Number(data.rating),
    };

    console.log("Rating Create Payload:", payload);

    try {
      // @ts-ignore
      await createMutation.mutateAsync(payload);
      void navigate({ to: "/pp_rating" });
    } catch (error) {
      console.error("Помилка створення рейтингу:", error);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Оцінити місце практики</h1>
      <p className="text-gray-600 text-sm">
        Додайте відгук студента про проходження практики на підприємстві.
      </p>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* ID Студента */}
        <div>
          <label className="block text-sm font-medium mb-1">ID Студента</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            placeholder="Введіть ID студента"
            {...register("studentId")}
          />
          {errors.studentId && (
            <p className="text-red-500 text-sm mt-1">{errors.studentId.message}</p>
          )}
        </div>

        {/* ID Місця практики */}
        <div>
          <label className="block text-sm font-medium mb-1">ID Місця практики (Practice Place)</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            placeholder="Введіть ID підприємства"
            {...register("practicePlaceId")} 
          />
          {errors.practicePlaceId && (
            <p className="text-red-500 text-sm mt-1">{errors.practicePlaceId.message}</p>
          )}
        </div>

        {/* Оцінка (1-5) */}
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
          <label className="block text-sm font-medium mb-1 text-yellow-800">Оцінка (1-5)</label>
          <div className="flex gap-4 items-center">
            <input
              className="border p-2 w-20 rounded focus:ring-2 focus:ring-yellow-500 outline-none text-center font-bold text-lg"
              type="number"
              min="1"
              max="5"
              {...register("rating")}
            />
            <span className="text-sm text-gray-500">
              (1 - Жахливо, 5 - Чудово)
            </span>
          </div>
          {errors.rating && (
            <p className="text-red-500 text-sm mt-1">{errors.rating.message}</p>
          )}
        </div>

        {/* Кнопка */}
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded w-full transition-colors disabled:opacity-50"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Збереження..." : "Зберегти оцінку"}
        </button>
      </form>
    </div>
  );
}