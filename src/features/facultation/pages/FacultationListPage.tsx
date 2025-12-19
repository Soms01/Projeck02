import { Link } from "@tanstack/react-router";
import type { JSX } from "react";
import { useFacs, useDeleteFac } from "../api/facultation.api";

export function FacListPage(): JSX.Element {
  const { data: facultations, isLoading, isError, error } = useFacs();
  const deleteMutation = useDeleteFac();

  if (isLoading) {
    return <div className="p-4 text-gray-600">Завантаження списку факультетів...</div>;
  }

  if (isError) {
    return (
      <div className="p-4 text-red-500">
        Помилка: {error?.message ?? "Не вдалося завантажити факультети"}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      {/* Заголовок та кнопка додавання */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Факультети</h1>

        <Link
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 transition-colors"
          to="/facultation/new"
        >
          ➕ Додати факультет
        </Link>
      </div>

      {/* Таблиця */}
      <div className="overflow-hidden border border-gray-300 rounded-lg shadow-sm">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 w-20">ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Назва факультету</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 w-48">Дії</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {facultations?.map((fac: any) => (
              <tr key={fac.Id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm text-gray-900">
                  {fac.Id}
                </td>

                <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                  {fac.Name}
                </td>

                <td className="px-4 py-3 text-sm text-center">
                  <div className="flex justify-center gap-4">
                    {/* Кнопка редагування */}
                    <Link
                      className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                      params={{ facultationid: String(fac.Id) }}
                      to="/facultation/$facultationid"
                    >
                      ✏ Редагувати
                    </Link>

                    {/* Кнопка видалення */}
                    <button
                      className="text-red-600 hover:text-red-800 font-medium hover:underline"
                      onClick={() => {
                        if (confirm(`Видалити факультет "${fac.Name}"?`)) {
                          deleteMutation.mutate(Number(fac.Id));
                        }
                      }}
                    >
                      🗑 Видалити
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {/* Стан, коли список порожній */}
            {facultations?.length === 0 && (
              <tr>
                <td className="py-8 text-center text-gray-500" colSpan={3}>
                  Факультетів ще не додано.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}