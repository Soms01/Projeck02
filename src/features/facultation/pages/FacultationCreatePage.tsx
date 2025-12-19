import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "@tanstack/react-router";
import type { JSX } from "react";

import { useCreateFac } from "../api/facultation.api";

const FacultationCreateSchema = z.object({
  name: z.string().min(2, "Назва факультету обовʼязкова"),
});

type FacultationCreateForm = z.input<typeof FacultationCreateSchema>;

export function FacCreatePage(): JSX.Element {
  const navigate = useNavigate();
  const createMutation = useCreateFac();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FacultationCreateForm>({
    resolver: zodResolver(FacultationCreateSchema),
  });

  const onSubmit: SubmitHandler<FacultationCreateForm> = async (data) => {
    const payload = {
      name: data.name,
    };

    try {
      await createMutation.mutateAsync(payload);
      void navigate({ to: "/facultation" });
    } catch (error) {
      console.error("Помилка створення факультету:", error);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Додати факультет</h1>
      <p className="text-gray-600 text-sm">
        Введіть назву нового факультету.
      </p>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {/* Назва Факультету */}
        <div>
          <label className="block text-sm font-medium mb-1">Назва Факультету</label>
          <input
            className="border p-2 w-full rounded focus:ring-2 focus:ring-blue-500 outline-none"
            type="text"
            placeholder="Напр. ФІКТ"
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
          {isSubmitting ? "Створення..." : "Створити факультет"}
        </button>
      </form>
    </div>
  );
}