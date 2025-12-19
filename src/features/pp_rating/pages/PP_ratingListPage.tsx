import { Link } from "@tanstack/react-router";
import type { JSX } from "react";

import { useRatings, useDeleteRating } from "../api/pp_rating.api";

export function RatingListPage(): JSX.Element {
  const { data: ratings, isLoading, isError, error } = useRatings();
  const deleteMutation = useDeleteRating();

  if (isLoading) return <div className="p-4 text-gray-600">Завантаження відгуків...</div>;
  if (isError) return <div className="p-4 text-red-500">Помилка: {error?.message}</div>;

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Рейтинг місць практики</h1>

        <Link
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 transition-colors"
          to="/pp_rating/new"
        >
          ➕ Оцінити місце
        </Link>
      </div>

      <div className="overflow-hidden border border-gray-300 rounded-lg shadow-sm">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left w-20">ID</th>
              <th className="px-4 py-3 text-left">Студент ID</th>
              <th className="px-4 py-3 text-left">Місце практики ID</th>
              <th className="px-4 py-3 text-left w-32">Оцінка</th>
              <th className="px-4 py-3 text-center w-48">Дії</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {ratings?.map((rating: any) => {
                const studentIdDisplay = rating.studentId 
                    || rating.student?.id 
                    || rating.student?.Id 
                    || "—";

                const placeIdDisplay = rating.practicePlaceId 
                    || rating.practicePlace?.id 
                    || rating.practicePlace?.Id 
                    || "—";

                return (
                  <tr key={rating.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm text-gray-900">{rating.id}</td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      Student: <span className="font-mono font-bold text-blue-600">{studentIdDisplay}</span>
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-600">
                      Place: <span className="font-mono font-bold text-blue-600">{placeIdDisplay}</span>
                    </td>

                    <td className="px-4 py-3 text-sm">
                      <div className="flex items-center text-yellow-500 font-bold">
                        <span className="mr-2 text-gray-900">{rating.rating}</span>
                        {/* Візуалізація зірок */}
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className={i < rating.rating ? "text-yellow-500" : "text-gray-300"}>
                            ★
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="px-4 py-3 text-sm text-center">
                      <div className="flex justify-center gap-4">
                        <Link
                          className="text-blue-600 hover:underline"
                          params={{ pp_ratingid: String(rating.id) }}
                          to="/pp_rating/$pp_ratingid"
                        >
                          ✏
                        </Link>
                        <button
                          className="text-red-600 hover:underline"
                          onClick={() => {
                            if (confirm(`Видалити оцінку ID ${rating.id}?`)) {
                              deleteMutation.mutate(Number(rating.id));
                            }
                          }}
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                );
            })}
            
            {ratings?.length === 0 && (
                <tr><td colSpan={5} className="text-center py-8 text-gray-500">Відгуків ще немає</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}