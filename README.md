 Лабораторна робота №8
## «Full-stack інтеграція: розробка UI для Туристичної агенції»
## 1. Короткий опис реалізованого функціоналу

У рамках роботи було реалізовано клієнтську частину (Frontend) для взаємодії з REST API системи для проходження практики студентами. Реалізовано десять основних модулів:
### **Модуль "Місто" (City)"**
- Перегляд каталогу міст  
- Додавання нового міста 
- Редагування інформації про місто
- Видалення міста
- Валідація даних форми через Zod
- Кешування та синхронізація даних через TanStack Query
### **Модуль "Місце практики" ( Practice_place)"**
- Перегляд каталогу місць
- Додавання нових місць
- Редагування наявних місць
- Видалення місць
- Зв'язок із сутністю "Місто" через ID
- Валідація даних форми через Zod
- Кешування та синхронізація даних через TanStack Query
### **Модуль "Менеджер Практики" (Practice_place_manager)"**
- Перегляд доступних менеджерів  
- Додавання нового менеджера  
- Редагування наявних менеджерів
- Видалення менеджера
- Валідація даних форми через Zod
- Кешування та синхронізація даних через TanStack Query
### **Модуль "Факультет" (Facultation)"**
- Перегляд каталогу факультетів
- Додавання нових факультетів
- Редагування наявних факультетів
- Видалення факультетів
- Валідація даних форми через Zod
- Кешування та синхронізація даних через TanStack Query
### **Модуль "Спеціалізація" (Specialition)"**
- Перегляд каталогу спеціалізацій   
- Створення нової спеціалізації  
- Редагування інформації про спеціазілацію
- Видалення спеціалізації
- Валідація даних форми через Zod
- Кешування та синхронізація даних через TanStack Query
### **Модуль "Менеджера університета" (Univerrsity_manager)"**
- Перегляд доступних менеджерів  
- Додавання нового менеджера  
- Редагування наявних менеджерів
- Видалення менеджера
- Валідація даних форми через Zod
- Кешування та синхронізація даних через TanStack Query
### **Модуль "Студент" (Student)"**
- Перегляд наявних студентів   
- Створення нового студента  
- Редагування інформації про студентів
- Видалення студента
- Валідація даних форми через Zod
- Кешування та синхронізація даних через TanStack Query
### **Модуль "Заявка" (Application)"**
- Перегляд доступних заявок  
- Додавання нової заявки  
- Редагування наявної заявки
- Видалення заявки
- Валідація даних форми через Zod
- Кешування та синхронізація даних через TanStack Query
### **Модуль "Рейтинг місця практики" (Practice_place_rating)"**
- Перегляд каталогу оцінок
- Створення нового нової оцінки  
- Редагування явної оцінки
- Видалення оцінки
- Валідація даних форми через Zod
- Кешування та синхронізація даних через TanStack Query
### **Модуль "Задачі" (Task)"**
- Перегляд доступних задач  
- Додавання нової задачі
- Редагування наявної задачі
- Видалення задачі
- Валідація даних форми через Zod
- Кешування та синхронізація даних через TanStack Query
##  2. Приклади ключового коду

### **Конфігурація Axios**
Налаштування базового клієнта для HTTP-запитів з автоматичним додаванням токена авторизації.
```
import type { AxiosError } from "axios";
import axios from 'axios';

const apiClient = axios.create({
  baseURL: "http://localhost:4000/v1", 
  
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        const axiosError = error as AxiosError<{ message?: string }>;

        const status = axiosError.response?.status;
        const message =
            axiosError.response?.data?.message ??
            axiosError.message ??
            "Unknown API error";

        console.error("API ERROR:", { status, message });

        return Promise.reject(axiosError);
    }
);

export default apiClient;
```
### **Хуки для TanStack Query**
```
Приклад реалізації CRUD-операцій для сутності Заявка (/Application).
import {useQuery,useMutation,useQueryClient,type UseQueryResult,type UseMutationResult,} from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import type {Application,CreateApplication,UpdateApplication} from "../types/index";

export const getApplications = async (): Promise<Array<Application>> => {
  const response = await apiClient.get("/application");
  return response.data;
};

export const getApplicationById = async (id: number): Promise<Application> => {
  const response = await apiClient.get(`/application/${id}`);
  return response.data;
};

export const createApplication = async (
  payload: CreateApplication
): Promise<Application> => {
  const response = await apiClient.post("/application", payload);
  return response.data;
};

export const updateApplication = async ({
  id,
  data,
}: {
  id: number;
  data: UpdateApplication;
}): Promise<Application> => {
  const response = await apiClient.patch(`/application/${id}`, data);
  return response.data;
};

export const deleteApplication = async (id: number): Promise<void> => {
  await apiClient.delete(`/application/${id}`);
};

export const useApplications = (): UseQueryResult<Array<Application>> =>
  useQuery({
    queryKey: ["application"],
    queryFn: getApplications,
  });

export const useApplication = (id: number): UseQueryResult<Application> =>
  useQuery({
    queryKey: ["application", id],
    queryFn: () => getApplicationById(id),
    enabled: Boolean(id),
  });

export const useCreateApplication = (): UseMutationResult<
  Application,
  unknown,
  CreateApplication
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createApplication,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["application"] });
    },
  });
};

export const useUpdateApplication = (): UseMutationResult<
  Application,
  unknown,
  { id: number; data: UpdateApplication }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateApplication,
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: ["application"] });
      void queryClient.setQueryData(["application", updated.id], updated);
    },
  });
};

export const useDeleteApplication = (): UseMutationResult<void, unknown, number> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteApplication,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["application"] });
    },
  });
};
```
### **Zod-схема**
```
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
```
## Скріншоти
### Сторінка зі списком Заявок
![img](./img/photo_1_2025-12-20_14-27-22.jpg)
### Форма створення заявки з помилками валідації
![img](./img/photo_2_2025-12-20_14-27-22.jpg)
### Вкладка Network (DevTools)
![img](./img/photo_3_2025-12-20_14-27-22.jpg)
## Коментарі щодо особливостей реалізації та труднощів
### Під час виконання роботи успішно реалізовано повний цикл CRUD-операцій для сутностей "Місто", "Місце практики", "Менеджер практики", "Рейтинг практики", "Заявка", "Задачі", "Факультет", "Спеціалізація", "Менеджер університета", "Студент". Було налаштовано взаємодію клієнтської частини з Node.js бекендом за допомогою бібліотеки Axios.
### Особливу увагу приділено валідації даних: використання бібліотеки Zod дозволило уникнути відправки некоректних даних на сервер, що зменшує навантаження на API.
