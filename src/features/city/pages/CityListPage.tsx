import { Link } from "@tanstack/react-router";
import type { JSX } from "react";
import { useCities, useDeleteCity } from "../api/city.api";

export function CityListPage(): JSX.Element {
  const { data: cities, isLoading, isError, error } = useCities();
  const deleteMutation = useDeleteCity();

  if (isLoading) return <div className="p-4">Завантаження...</div>;
  if (isError) return <div className="p-4 text-red-500">Error: {error?.message}</div>;

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Довідник міст</h1>
        <Link className="bg-blue-600 text-white px-4 py-2 rounded" to="/city/new">
          ➕ Додати місто
        </Link>
      </div>

      <div className="overflow-hidden border border-gray-300 rounded-lg shadow-sm">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left w-24">ID</th>
              <th className="px-4 py-3 text-left">Назва міста</th>
              <th className="px-4 py-3 text-center w-48">Дії</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {cities?.map((city: any) => (
              <tr key={city.Id} className="hover:bg-gray-50">  
                <td className="px-4 py-3">{city.Id}</td> 
                <td className="px-4 py-3 font-medium">{city.Name}</td>
                <td className="px-4 py-3 text-center">
                  <div className="flex justify-center gap-4">
                    <Link
                      className="text-blue-600 hover:underline"
                      params={{ cityid: String(city.Id) }}
                      to="/city/$cityid"
                    >
                      ✏
                    </Link>
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => {
                        if (confirm(`Видалити?`)) {
                          deleteMutation.mutate(Number(city.Id));
                        }
                      }}
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}