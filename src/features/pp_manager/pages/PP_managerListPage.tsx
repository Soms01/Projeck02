import { Link } from "@tanstack/react-router";
import type { JSX } from "react";

import { useManagers, useDeleteManager } from "../api/pp_manager.api";

export function ManagerListPage(): JSX.Element {
  const { data: managers, isLoading, isError, error } = useManagers();
  const deleteMutation = useDeleteManager();

  if (isLoading) {
    return <div className="p-4 text-gray-600">Завантаження списку керівників...</div>;
  }

  if (isError) {
    return (
      <div className="p-4 text-red-500">
        Помилка: {error?.message ?? "Не вдалося завантажити керівників"}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      {/* Заголовок та кнопка додавання */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Керівники від підприємств (КПМП)</h1>

        <Link
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 transition-colors"
          to="/pp_manager/new"
        >
          ➕ Додати керівника
        </Link>
      </div>

      {/* Таблиця */}
      <div className="overflow-hidden border border-gray-300 rounded-lg shadow-sm">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 w-20">ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">ПІБ</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Підприємство</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 w-48">Дії</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {managers?.map((manager: any) => (
              <tr key={manager.Id || manager.id} className="hover:bg-gray-50 transition-colors">
                
                {/* ID */}
                <td className="px-4 py-3 text-sm text-gray-900">
                  {manager.Id || manager.id}
                </td>

                {/* ПІБ (Fullname vs full_name) */}
                <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                  {manager.Fullname || manager.fullname || manager.full_name || "—"}
                </td>


                {/* Місце практики + Місто */}
                <td className="px-4 py-3 text-sm text-gray-900">
                  <div>
                    {/* Назва підприємства */}
                    <span className="font-medium block">
                        {manager.practice_place?.Name || manager.practice_place?.name|| "Не вказано"}
                    </span>
                    
                    {/* Назва міста (ми додали це в сервісі!) */}
                    <span className="text-xs text-gray-500">
                        📍 {manager.place?.city?.Name || manager.place?.city?.name || ""}
                    </span>
                  </div>
                </td>

                {/* Дії */}
                <td className="px-4 py-3 text-sm text-center">
                  <div className="flex justify-center gap-4">
                    <Link
                      className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                      params={{ pp_managerid: String(manager.Id || manager.id) }}
                      to="/pp_manager/$pp_managerid"
                    >
                      ✏
                    </Link>

                    <button
                      className="text-red-600 hover:text-red-800 font-medium hover:underline"
                      onClick={() => {
                         const id = Number(manager.Id || manager.id);
                         const name = manager.Fullname || manager.fullname || manager.full_name;
                        if (confirm(`Видалити керівника "${name}"?`)) {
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

            {managers?.length === 0 && (
              <tr>
                <td className="py-8 text-center text-gray-500" colSpan={5}>
                  Керівників ще не додано.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}