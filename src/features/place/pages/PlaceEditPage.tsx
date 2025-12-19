import { useEffect } from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";
import { usePlace, useUpdatePlace } from "../api/place.api";

const PlaceEditSchema = z.object({
  name: z.string().min(1, "Назва місця обовʼязкова"),
  cityId: z.coerce.number().min(1, "ID міста обовʼязковий"),
  description: z.string().optional(),
  popularity: z.coerce.number().min(0).optional(),
});

type PlaceEditForm = z.input<typeof PlaceEditSchema>;

export function PlaceEditPage(): JSX.Element {
  const { placeid } = useParams({ from: "/place/$placeid" });
  const navigate = useNavigate();
  const  placeIdNumber = Number(placeid);

  const { data: place, isLoading } = usePlace(placeIdNumber);
  const updateMutation = useUpdatePlace();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PlaceEditForm>({
    resolver: zodResolver(PlaceEditSchema),
  });
  useEffect(() => {
    if (place) {
      reset({
        name: place.name,
        cityId: Number(place.city_id),
        description: place.description || "",
        popularity: place.popularity || 0,
      });
    }
  }, [place, reset]);

  const onSubmit: SubmitHandler<PlaceEditForm> = async (data) => {
    const payload = {
      id: placeIdNumber,
      data: {
        name: data.name,
        city_id: Number(data.cityId),
        description: data.description,
        popularity: Number(data.popularity),
      },
    };

    try {
      await updateMutation.mutateAsync(payload);
      void navigate({ to: "/place" });
    } catch (error) {
      console.error("Помилка оновлення місця практики:", error);
    }
  };

  if (isLoading) return <div className="p-6">Завантаження...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Редагувати місце #{placeid}</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* Назва */}
        <div>
          <label className="block text-sm font-medium mb-1">Назва підприємства</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* ID Міста */}
        <div className="p-4 bg-gray-50 rounded border border-gray-200">
          <label className="block text-sm font-medium mb-1">ID Міста</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            {...register("cityId")}
          />
          {errors.cityId && (
            <p className="text-red-500 text-sm mt-1">{errors.cityId.message}</p>
          )}
          
          <p className="text-xs text-gray-500 mt-1">
             Поточне місто ID: {place?.city_id}
          </p>
        </div>

        {/* Опис (Textarea) */}
        <div>
          <label className="block text-sm font-medium mb-1">Опис</label>
          <textarea
            className="border p-2 w-full rounded h-24 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Опис діяльності..."
            {...register("description")}
          />
        </div>

        {/* Популярність */}
        <div>
          <label className="block text-sm font-medium mb-1">Популярність (рейтинг)</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="number"
            min="0"
            {...register("popularity")}
          />
        </div>

        {/* Кнопки */}
        <div className="flex gap-2 pt-2">
            <button
                type="button"
                onClick={() => navigate({ to: "/place" })}
                className="bg-gray-300 hover:bg-gray-400 text-black font-medium px-4 py-2 rounded transition-colors"
            >
                Скасувати
            </button>
            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded flex-1 transition-colors"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Збереження..." : "Оновити місце"}
            </button>
        </div>
      </form>
    </div>
  );
}