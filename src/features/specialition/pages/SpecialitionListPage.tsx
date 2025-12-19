import { Link } from "@tanstack/react-router";
import type { JSX } from "react";
import { useSpecs, useDeleteSpec } from "../api/specialition.api";

export function SpecListPage(): JSX.Element {
  const { data: specialitions, isLoading, isError, error } = useSpecs();
  const deleteMutation = useDeleteSpec();

  if (isLoading) {
    return <div className="p-4 text-gray-600">Завантаження списку спеціальностей...</div>;
  }

  if (isError) {
    return (
      <div className="p-4 text-red-500">
        Помилка: {error?.message ?? "Не вдалося завантажити спеціальності"}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      {/* Заголовок та кнопка додавання */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Спеціальності</h1>

        <Link
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 transition-colors"
          to="/specialition/new"
        >
          ➕ Додати спеціальність
        </Link>
      </div>

      {/* Таблиця */}
      <div className="overflow-hidden border border-gray-300 rounded-lg shadow-sm">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 w-20">ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 w-24">Код</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Назва</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Факультет</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 w-48">Дії</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {specialitions?.map((spec: any) => (
              <tr key={spec.Id || spec.id} className="hover:bg-gray-50 transition-colors">
                
                {/* ID */}
                <td className="px-4 py-3 text-sm text-gray-900">
                  {spec.Id || spec.id}
                </td>

                {/* Код (Code vs code) */}
                <td className="px-4 py-3 text-sm text-gray-900 font-mono font-bold">
                  {spec.Code || spec.code || "—"}
                </td>

                {/* Назва (Name vs name) */}
                <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                  {spec.Name || spec.name || "—"}
                </td>

                {/* Факультет: перевіряємо вкладені об'єкти */}
                <td className="px-4 py-3 text-sm text-gray-600">
                  {spec.facultation?.Name || spec.facultation?.name || 
                   spec.Facultation?.Name || spec.Facultation?.name || 
                   spec.facultation_name || 
                   (spec.facultation_id ? `ID: ${spec.facultation_id}` : "Не вказано")}
                </td>

                {/* Дії */}
                <td className="px-4 py-3 text-sm text-center">
                  <div className="flex justify-center gap-4">
                    <Link
                      className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                      params={{ specialitionid: String(spec.Id || spec.id) }}
                      to="/specialition/$specialitionid"
                    >
                      ✏ Редагувати
                    </Link>

                    <button
                      className="text-red-600 hover:text-red-800 font-medium hover:underline"
                      onClick={() => {
                        const id = Number(spec.Id || spec.id);
                        const name = spec.Name || spec.name;
                        if (confirm(`Видалити спеціальність "${name}"?`)) {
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

            {specialitions?.length === 0 && (
              <tr>
                <td className="py-8 text-center text-gray-500" colSpan={5}>
                  Спеціальностей ще не додано.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}