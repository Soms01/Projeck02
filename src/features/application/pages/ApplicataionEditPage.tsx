import { useEffect } from "react";
import { useParams, useNavigate } from "@tanstack/react-router";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";
import { useApplication, useUpdateApplication } from "../api/application.api";

const ApplicationEditSchema = z.object({
  studentId: z.coerce.number().min(1, "ID студента обовʼязковий"),
  placeId: z.coerce.number().min(1, "ID місця практики обовʼязковий"),
  unManagerId: z.coerce.number().optional().nullable(),
  ppManagerId: z.coerce.number().optional().nullable(),
  practiceType: z.string().min(1, "Тип практики обовʼязковий"),
  dateFrom: z.string().min(1, "Дата початку обовʼязкова"),
  dateTo: z.string().min(1, "Дата завершення обовʼязкова"),
});

type ApplicationEditForm = z.input<typeof ApplicationEditSchema>;

export function ApplicationEditPage(): JSX.Element {
  const { applicationid } = useParams({ from: "/application/$applicationid" });
  const navigate = useNavigate();
  const appIdNumber = Number(applicationid);
  const { data: application, isLoading } = useApplication(appIdNumber);
  const updateMutation = useUpdateApplication();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationEditForm>({
    resolver: zodResolver(ApplicationEditSchema),
  });
  useEffect(() => {
    if (application) {
      const formatDate = (date: any) => {
        if (!date) return "";
        try {
            return new Date(date).toISOString().split('T')[0];
        } catch (e) {
            return String(date);
        }
      };

      reset({
        studentId: Number( application.student_id),
        placeId: Number( application.place_id ),
        unManagerId: ( application.un_manager_id) 
            ? Number( application.un_manager_id) 
            : null,
        ppManagerId: ( application.pp_manager_id) 
            ? Number( application.pp_manager_id) 
            : null,
        practiceType:  application.practice_type,
        dateFrom: formatDate( application.date_from),
        dateTo: formatDate( application.date_to),
      });
    }
  }, [application, reset]);

  const onSubmit: SubmitHandler<ApplicationEditForm> = async (data) => {
    const payload = {
      id: appIdNumber,
      data: {
        studentId: Number(data.studentId),
        practicePlaceId: Number(data.placeId),
        universityManagerId: data.unManagerId ? Number(data.unManagerId) : undefined,
        practicePlaceManagerId: data.ppManagerId ? Number(data.ppManagerId) : undefined,
        type_practice: data.practiceType,
        dateFrom: data.dateFrom,
        dateTo: data.dateTo,
      },
    };

    console.log("Update Payload:", payload);

    try {
      // @ts-ignore
      await updateMutation.mutateAsync(payload);
      void navigate({ to: "/application" });
    } catch (error) {
      console.error("Помилка оновлення заявки:", error);
    }
  };

  if (isLoading) return <div className="p-6">Завантаження...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Редагувати заявку #{appIdNumber}</h1>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* ID Block */}
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium mb-1">ID Студента</label>
                <input type="number" className="border p-2 w-full rounded" {...register("studentId")} />
                {errors.studentId && <p className="text-red-500 text-sm">{errors.studentId.message}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">ID Місця практики</label>
                <input type="number" className="border p-2 w-full rounded" {...register("placeId")} />
                {errors.placeId && <p className="text-red-500 text-sm">{errors.placeId.message}</p>}
            </div>
        </div>

        {/* Managers */}
        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded border">
            <div>
                <label className="block text-sm font-medium mb-1">Керівник (Універ)</label>
                <input 
                    type="number" 
                    placeholder="ID (optional)" 
                    className="border p-2 w-full rounded" 
                    {...register("unManagerId")} 
                />
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Керівник (Підпр.)</label>
                <input 
                    type="number" 
                    placeholder="ID (optional)" 
                    className="border p-2 w-full rounded" 
                    {...register("ppManagerId")} 
                />
            </div>
        </div>

        {/* Practice Type */}
        <div>
            <label className="block text-sm font-medium mb-1">Вид практики</label>
            <input 
                type="text" 
                placeholder="Наприклад: Виробнича"
                className="border p-2 w-full rounded" 
                {...register("practiceType")} 
            />
             {errors.practiceType && <p className="text-red-500 text-sm">{errors.practiceType.message}</p>}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium mb-1">Дата початку</label>
                <input type="date" className="border p-2 w-full rounded" {...register("dateFrom")} />
                {errors.dateFrom && <p className="text-red-500 text-sm">{errors.dateFrom.message}</p>}
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Дата завершення</label>
                <input type="date" className="border p-2 w-full rounded" {...register("dateTo")} />
                {errors.dateTo && <p className="text-red-500 text-sm">{errors.dateTo.message}</p>}
            </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-2">
            <button
                type="button"
                onClick={() => navigate({ to: "/application" })}
                className="bg-gray-300 hover:bg-gray-400 text-black font-medium px-4 py-2 rounded transition-colors"
            >
                Скасувати
            </button>
            <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded flex-1 transition-colors"
                disabled={isSubmitting}
            >
                {isSubmitting ? "Збереження..." : "Оновити заявку"}
            </button>
        </div>
      </form>
    </div>
  );
}