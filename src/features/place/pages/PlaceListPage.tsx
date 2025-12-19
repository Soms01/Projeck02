import { Link } from "@tanstack/react-router";
import type { JSX } from "react";
import { usePlaces, useDeletePlace } from "../api/place.api";

export function PlaceListPage(): JSX.Element {
  const { data: places, isLoading, isError, error } = usePlaces();
  const deleteMutation = useDeletePlace();

  if (isLoading) {
    return <div className="p-4 text-gray-600">Завантаження списку місць...</div>;
  }

  if (isError) {
    return (
      <div className="p-4 text-red-500">
        Помилка: {error?.message ?? "Не вдалося завантажити місця практики"}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      {/* Заголовок та кнопка додавання */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">База місць практики</h1>

        <Link
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 transition-colors"
          to="/place/new"
        >
          ➕ Додати місце
        </Link>
      </div>


      {/* Таблиця */}
      <div className="overflow-hidden border border-gray-300 rounded-lg shadow-sm">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 w-20">ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Назва</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Місто</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Популярність</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 w-48">Дії</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {places?.map((place: any) => (
              <tr key={place.Id || place.id} className="hover:bg-gray-50 transition-colors">
                
                {/* ID */}
                <td className="px-4 py-3 text-sm text-gray-900">
                  {place.Id || place.id}
                </td>

                {/* Назва */}
                <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                  {place.Name || place.name}
                </td>

                {/* Місто (з вкладеного об'єкта) */}
                <td className="px-4 py-3 text-sm text-gray-900">
                  {place.City?.Name || place.city?.Name || place.City?.name || place.city?.name || "—"}
                </td>

                {/* Популярність */}
                <td className="px-4 py-3 text-sm text-gray-900">
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-bold">
                    ★ {place.Popularity ?? place.popularity ?? 0}
                  </span>
                </td>

                {/* Дії */}
                <td className="px-4 py-3 text-sm text-center">
                  <div className="flex justify-center gap-4">
                    {/* Кнопка редагування */}
                    <Link
                      className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                      params={{ placeid: String(place.Id || place.id) }}
                      to="/place/$placeid"
                    >
                      ✏ Редагувати
                    </Link>

                    {/* Кнопка видалення */}
                    <button
                      className="text-red-600 hover:text-red-800 font-medium hover:underline"
                      onClick={() => {
                        const id = Number(place.Id || place.id);
                        const name = place.Name || place.name;
                        if (confirm(`Видалити місце "${name}"?`)) {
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

            {/* Стан, коли список порожній */}
            {places?.length === 0 && (
              <tr>
                <td className="py-8 text-center text-gray-500" colSpan={5}>
                  Місць практики ще не додано.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}