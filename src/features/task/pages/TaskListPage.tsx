import { Link } from "@tanstack/react-router";
import type { JSX } from "react";
import { useTasks, useDeleteTask } from "../api/task.api";

export function TaskListPage(): JSX.Element {
  const { data: tasks, isLoading, isError, error } = useTasks();
  const deleteMutation = useDeleteTask();

  if (isLoading) return <div className="p-4 text-gray-600">Завантаження...</div>;
  if (isError) return <div className="p-4 text-red-500">Помилка: {error?.message}</div>;

  return (
    <div className="p-6 space-y-4">
      {/* Заголовок та кнопка */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Список завдань</h1>
        <Link
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 transition-colors"
          to="/task/new"
        >
          ➕ Додати задачу
        </Link>
      </div>

      {/* Таблиця */}
      <div className="overflow-hidden border border-gray-300 rounded-lg shadow-sm">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left w-20">ID</th>
              <th className="px-4 py-3 text-left w-32">Заявка ID</th>
              <th className="px-4 py-3 text-left">Назва</th>
              <th className="px-4 py-3 text-left">Оцінка</th>
              <th className="px-4 py-3 text-center w-48">Дії</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {tasks?.map((task: any) => {
                const currentRating = task.rating ?? task.grade;

                return (
                  <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                    {/* ID Задачі */}
                    <td className="px-4 py-3 text-sm font-medium">
                        {task.id}
                    </td>

                    {/* ID Заявки - тепер це просто число з DTO! */}
                    <td className="px-4 py-3 text-sm text-gray-600">
                     <span className="font-mono font-bold text-blue-600">
                        {task.applicationId || "—"}
                      </span>
                    </td>

                    {/* Назва */}
                    <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                      {task.name}
                    </td>

                    {/* Оцінка */}
                    <td className="px-4 py-3 text-sm">
                        {currentRating !== null && currentRating !== undefined && currentRating > 0 ? (
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                currentRating >= 90 ? "bg-green-100 text-green-800" :
                                currentRating >= 60 ? "bg-blue-100 text-blue-800" :
                                "bg-red-100 text-red-800"
                            }`}>
                                {currentRating} / 100
                            </span>
                        ) : (
                            <span className="text-gray-400 italic">—</span>
                        )}
                    </td>

                    {/* Дії */}
                    <td className="px-4 py-3 text-sm text-center">
                      <div className="flex justify-center gap-4">
                        <Link
                          className="text-blue-600 hover:underline"
                          params={{ taskid: String(task.id) }}
                          to="/task/$taskid"
                        >
                          ✏ Редагувати
                        </Link>
                        <button
                          className="text-red-600 hover:underline"
                          onClick={() => {
                            if(confirm(`Видалити задачу "${task.name}"?`)) {
                                deleteMutation.mutate(Number(task.id));
                            }
                          }}
                        >
                          🗑 Видалити
                        </button>
                      </div>
                    </td>
                  </tr>
                );
            })}
             
            {tasks?.length === 0 && (
                <tr><td colSpan={5} className="text-center py-8 text-gray-500">Задач ще не створено</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}