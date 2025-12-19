import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "@tanstack/react-router";
import type { JSX } from "react";
import { useCreateApplication } from "../api/application.api";

const ApplicationCreateSchema = z.object({
  studentId: z.coerce.number().min(1, "ID студента обовʼязковий"),
  placeId: z.coerce.number().min(1, "ID місця практики обовʼязковий"),
  unManagerId: z.coerce.number().optional(), 
  ppManagerId: z.coerce.number().optional(),
  practiceType: z.string().min(1, "Введіть тип практики"),
  dateFrom: z.string().min(1, "Оберіть дату початку"),
  dateTo: z.string().min(1, "Оберіть дату завершення"),
});

type ApplicationCreateForm = z.input<typeof ApplicationCreateSchema>;

export function ApplicationCreatePage(): JSX.Element {
  const navigate = useNavigate();
  const createMutation = useCreateApplication();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationCreateForm>({
    resolver: zodResolver(ApplicationCreateSchema),
  });

  const onSubmit: SubmitHandler<ApplicationCreateForm> = async (data) => {
    const payload = {
      studentId: Number(data.studentId),
      practicePlaceId: Number(data.placeId),
      universityManagerId: data.unManagerId ? Number(data.unManagerId) : undefined,
      practicePlaceManagerId: data.ppManagerId ? Number(data.ppManagerId) : undefined,
      dateFrom: data.dateFrom,
      dateTo: data.dateTo,
      type_practice: data.practiceType, 
      report: "" 
    };

    console.log("Payload to send:", payload);

    try {
      // @ts-ignore
      await createMutation.mutateAsync(payload);
      void navigate({ to: "/application" });
    } catch (error) {
      console.error("Помилка створення заявки:", error);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Створити заявку на практику</h1>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium mb-1">ID Студента</label>
              <input className="border p-2 w-full rounded" type="number" {...register("studentId")} />
              {errors.studentId && <p className="text-red-500 text-sm">{errors.studentId.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">ID Місця практики</label>
              <input className="border p-2 w-full rounded" type="number" {...register("placeId")} />
              {errors.placeId && <p className="text-red-500 text-sm">{errors.placeId.message}</p>}
            </div>
        </div>

        {/* Менеджери */}
        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-3 rounded border">
           <div>
            <label className="block text-sm font-medium mb-1">ID Керівника (Універ)</label>
            <input
              className="border p-2 w-full rounded bg-white"
              type="number"
              placeholder="Необов'язково"
              {...register("unManagerId")}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">ID Керівника (Підпр.)</label>
            <input
              className="border p-2 w-full rounded bg-white"
              type="number"
              placeholder="Необов'язково"
              {...register("ppManagerId")}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Вид практики</label>
          <input
             className="border p-2 w-full rounded"
             type="text"
             placeholder="Наприклад: Виробнича"
             {...register("practiceType")}
          />
          {errors.practiceType && <p className="text-red-500 text-sm">{errors.practiceType.message}</p>}
        </div>

        {/* Поле форми проходження видалено */}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Дата початку</label>
            <input className="border p-2 w-full rounded" type="date" {...register("dateFrom")} />
            {errors.dateFrom && <p className="text-red-500 text-sm">{errors.dateFrom.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Дата завершення</label>
            <input className="border p-2 w-full rounded" type="date" {...register("dateTo")} />
            {errors.dateTo && <p className="text-red-500 text-sm">{errors.dateTo.message}</p>}
          </div>
        </div>

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded w-full transition-colors"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Створення..." : "Подати заявку"}
        </button>
      </form>
    </div>
  );
}