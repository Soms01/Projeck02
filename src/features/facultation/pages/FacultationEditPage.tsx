import { useEffect } from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";
import { useFac, useUpdateFac } from "../api/facultation.api";

const FacultationEditSchema = z.object({
  name: z.string().min(2, "Назва факультету обовʼязкова"),
});

type FacultationEditForm = z.input<typeof FacultationEditSchema>;

export function FacEditPage(): JSX.Element {
  const { facultationid } = useParams({ from: "/facultation/$facultationid" });
  const navigate = useNavigate();
    const  facIdNumber = Number(facultationid);
  const { data: facultation, isLoading } = useFac(facIdNumber);
  const updateMutation = useUpdateFac();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FacultationEditForm>({
    resolver: zodResolver(FacultationEditSchema),
  });
  useEffect(() => {
    if (facultation) {
      reset({
        name: facultation.name,
      });
    }
  }, [facultation, reset]);

  const onSubmit: SubmitHandler<FacultationEditForm> = async (data) => {
    const payload = {
      id: facIdNumber,
      data: {
        name: data.name,
      },
    };

    try {
      await updateMutation.mutateAsync(payload);
      void navigate({ to: "/facultation" });
    } catch (error) {
      console.error("Помилка оновлення факультету:", error);
    }
  };

  if (isLoading) return <div className="p-6">Завантаження...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Редагувати факультет #{facultationid}</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>

        {/* Назва Факультету */}
        <div>
          <label className="block text-sm font-medium mb-1">Назва Факультету</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Кнопки */}
        <div className="flex gap-2 pt-2">
            <button
                type="button"
                onClick={() => navigate({ to: "/facultation" })}
                className="bg-gray-300 hover:bg-gray-400 text-black font-medium px-4 py-2 rounded transition-colors"
            >
                Скасувати
            </button>
            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded flex-1 transition-colors"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Збереження..." : "Оновити факультет"}
            </button>
        </div>
      </form>
    </div>
  );
}