import { useEffect } from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";

import { useRating, useUpdateRating } from "../api/pp_rating.api";

const RatingEditSchema = z.object({
  studentId: z.coerce.number(),
  placeId: z.coerce.number(),
  
  rating: z.coerce.number().min(1, "Мінімальна оцінка 1").max(5, "Максимальна оцінка 5"),
  comment: z.string().optional(),
});

type RatingEditForm = z.input<typeof RatingEditSchema>;

export function RatingEditPage(): JSX.Element {
  const { pp_ratingid } = useParams({ from: "/pp_rating/$pp_ratingid" });
  const navigate = useNavigate();
  const ratingIdNumber = Number(pp_ratingid);
  const { data: rating, isLoading } = useRating(ratingIdNumber);
  const updateMutation = useUpdateRating();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RatingEditForm>({
    resolver: zodResolver(RatingEditSchema),
  });

  useEffect(() => {
    if (rating) {
      reset({
        studentId: Number(rating.studentId),
        placeId: Number(rating.placeId),
        rating: rating.rating,
      });
    }
  }, [rating, reset]);

  const onSubmit: SubmitHandler<RatingEditForm> = async (data) => {
    const payload = {
      id: ratingIdNumber,
      data: {
        rating: Number(data.rating),
        comment: data.comment,
      },
    };

    console.log("Update Payload:", payload);

    try {
      // @ts-ignore
      await updateMutation.mutateAsync(payload);
      void navigate({ to: "/pp_rating" });
    } catch (error) {
      console.error("Помилка оновлення рейтингу:", error);
    }
  };

  if (isLoading) return <div className="p-6">Завантаження...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Редагувати оцінку #{pp_ratingid}</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        <div className="grid grid-cols-2 gap-4">
            {/* ID Студента (Read Only) */}
            <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                <label className="block text-sm font-medium mb-1 text-gray-600">ID Студента</label>
                <input
                    className="w-full bg-transparent outline-none text-gray-800 font-medium cursor-not-allowed"
                    type="number"
                    readOnly
                    {...register("studentId")}
                />
            </div>

            {/* ID Місця (Read Only) */}
            <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                <label className="block text-sm font-medium mb-1 text-gray-600">ID Місця</label>
                <input
                    className="w-full bg-transparent outline-none text-gray-800 font-medium cursor-not-allowed"
                    type="number"
                    readOnly
                    {...register("placeId")}
                />
            </div>
        </div>

        {/* Оцінка (1-5) */}
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
          <label className="block text-sm font-medium mb-1 text-yellow-800">Оцінка (1-5)</label>
          <div className="flex gap-4 items-center">
            <input
              className="border p-2 w-20 rounded focus:ring-2 focus:ring-yellow-500 outline-none text-center bg-white font-bold text-lg"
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
        {/* Кнопки */}
        <div className="flex gap-2 pt-2">
            <button
                type="button"
                onClick={() => navigate({ to: "/pp_rating" })}
                className="bg-gray-300 hover:bg-gray-400 text-black font-medium px-4 py-2 rounded transition-colors"
            >
                Скасувати
            </button>
            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded flex-1 transition-colors"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Збереження..." : "Оновити оцінку"}
            </button>
        </div>
      </form>
    </div>
  );
}