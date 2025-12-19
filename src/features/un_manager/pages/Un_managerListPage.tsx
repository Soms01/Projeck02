import { Link } from "@tanstack/react-router";
import type { JSX } from "react";
import { useManagers, useDeleteManager } from "../api/un_manager.api";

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
        <h1 className="text-2xl font-bold">Керівники від університету (КПУ)</h1>

        <Link
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 transition-colors"
          to="/un_manager/new"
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
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Факультет</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 w-48">Дії</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {/* Використовуємо any, щоб перевірити всі варіанти регістру */}
            {managers?.map((manager: any) => (
              <tr key={manager.id || manager.Id} className="hover:bg-gray-50 transition-colors">
                
                {/* ID */}
                <td className="px-4 py-3 text-sm text-gray-900">
                  {manager.id || manager.Id}
                </td>

                {/* ПІБ (Перевіряємо fullName, Fullname, full_name) */}
                <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                  {manager.fullName || manager.Fullname || manager.full_name || manager.fullname || "—"}
                </td>

                {/* Факультет (Назва або ID) */}
                <td className="px-4 py-3 text-sm text-gray-600">
                  {/* Спроба дістати назву з вкладеного об'єкта, якщо він є */}
                  {manager.facultation?.name || manager.facultation?.Name || 
                   manager.facultation_name || 
                   `ID: ${manager.facultationId || manager.facultation_id || "Не вказано"}`}
                </td>

                {/* Дії */}
                <td className="px-4 py-3 text-sm text-center">
                  <div className="flex justify-center gap-4">
                    <Link
                      className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                      params={{ un_managerid: String(manager.id || manager.Id) }}
                      to="/un_manager/$un_managerid"
                    >
                      ✏ Редагувати
                    </Link>

                    <button
                      className="text-red-600 hover:text-red-800 font-medium hover:underline"
                      onClick={() => {
                        const id = Number(manager.id || manager.Id);
                        const name = manager.fullName || manager.Fullname || manager.full_name;
                        if (confirm(`Видалити керівника "${name}"?`)) {
                          deleteMutation.mutate(id);
                        }
                      }}
                    >
                      🗑 Видалити
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {managers?.length === 0 && (
              <tr>
                <td className="py-8 text-center text-gray-500" colSpan={4}>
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