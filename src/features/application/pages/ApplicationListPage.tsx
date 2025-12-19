import { Link } from "@tanstack/react-router";
import { useApplications, useDeleteApplication } from "../api/application.api";
import type { JSX } from "react";

export function ApplicationListPage(): JSX.Element {
  const { data: applications, isLoading, isError, error } = useApplications();
  const deleteMutation = useDeleteApplication();

  if (isLoading) {
    return <div className="p-4 text-gray-600">Завантаження списку заявок...</div>;
  }

  if (isError) {
    return (
      <div className="p-4 text-red-500">
        Помилка: {error?.message ?? "Невідома помилка"}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Заявки на практику</h1>

        <Link
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 transition-colors"
          to="/application/new"
        >
          ➕ Подати заявку
        </Link>
      </div>

      <div className="overflow-x-auto border border-gray-300 rounded-lg shadow-sm">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 w-16">ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Студент</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Місце практики</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Тип</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Період</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 w-32">Дії</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {applications?.map((app: any) => (
              <tr key={app.Id || app.id} className="hover:bg-gray-50 transition-colors">
                {/* ID */}
                <td className="px-4 py-3 text-sm text-gray-900">
                  {app.Id || app.id}
                </td>

                {/* Студент (вкладений об'єкт) */}
                <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                  {app.studentid?.fullname || app.studentid?.Fullname || 
                   app.studentId?.fullname || 
                   "Невідомий студент"}
                </td>

                {/* Місце практики (вкладений об'єкт) */}
                <td className="px-4 py-3 text-sm text-gray-900">
                  {app.placeid?.Name || app.placeid?.name || 
                   app.placeid?.city?.Name ||
                   "Не вказано"}
                </td>

                {/* Тип практики */}
                <td className="px-4 py-3 text-sm text-gray-900">
                  {app.type_practice || app.typePractice || "—"}
                </td>

                {/* Дати (з форматуванням) */}
                <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                  <div className="text-xs text-gray-500">З:</div>
                  <div>
                    {app.dateFrom 
                      ? new Date(app.dateFrom).toLocaleDateString() 
                      : (app.date_from ? new Date(app.date_from).toLocaleDateString() : "—")}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">До:</div>
                  <div>
                    {app.dateTo 
                      ? new Date(app.dateTo).toLocaleDateString() 
                      : (app.date_to ? new Date(app.date_to).toLocaleDateString() : "—")}
                  </div>
                </td>

                {/* Дії */}
                <td className="px-4 py-3 text-sm text-center">
                  <div className="flex justify-center gap-3">
                    <Link
                      className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
                      params={{ applicationid: String(app.Id || app.id) }}
                      to="/application/$applicationid"
                    >
                      ✏
                    </Link>

                    <button
                      className="text-red-600 hover:text-red-800 hover:underline font-medium"
                      onClick={() => {
                        const id = Number(app.Id || app.id);
                        if (confirm(`Видалити заявку #${id}?`)) {
                          deleteMutation.mutate(id);
                        }
                      }}
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {/* Стан, коли список порожній */}
            {applications?.length === 0 && (
              <tr>
                <td className="py-8 text-center text-gray-500" colSpan={6}>
                  Заявок поки що немає. Створіть першу!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}