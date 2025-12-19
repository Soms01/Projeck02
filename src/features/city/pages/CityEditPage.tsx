import { useEffect } from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";
import { useCity, useUpdateCity } from "../api/city.api";

const CityEditSchema = z.object({
  name: z.string().min(1, "Назва міста обовʼязкова").max(100, "Назва занадто довга"),
});

type CityEditForm = z.input<typeof CityEditSchema>;

export function CityEditPage(): JSX.Element {
  const { cityid } = useParams({ from: "/city/$cityid" });
  const navigate = useNavigate();
  const cityIdNumber = Number(cityid);

  const { data: city, isLoading } = useCity(cityIdNumber);
  const updateMutation = useUpdateCity();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CityEditForm>({
    resolver: zodResolver(CityEditSchema),
  });

  useEffect(() => {
    if (city) {
      const rawCity = city as any;
      
      reset({
        name: rawCity.name || rawCity.Name || "",
      });
    }
  }, [city, reset]);

  const onSubmit: SubmitHandler<CityEditForm> = async (data) => {
    console.log("Відправка форми:", data);

    const payload = {
      id: cityIdNumber,
      data: {
        name: data.name,
      },
    };

    try {
      await updateMutation.mutateAsync(payload);
      void navigate({ to: "/city" });
    } catch (error) {
      console.error("Помилка оновлення міста:", error);
    }
  };

  if (isLoading) return <div className="p-6">Завантаження...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Редагувати місто #{cityid}</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* Назва міста */}
        <div>
          <label className="block text-sm font-medium mb-1">Назва міста</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div className="flex gap-2 pt-2">
            <button
                type="button"
                onClick={() => navigate({ to: "/city" })}
                className="bg-gray-300 hover:bg-gray-400 text-black font-medium px-4 py-2 rounded transition-colors"
            >
                Скасувати
            </button>
            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded flex-1 transition-colors"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Збереження..." : "Оновити місто"}
            </button>
        </div>
      </form>
    </div>
  );
}