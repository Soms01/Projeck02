import { Link } from "@tanstack/react-router";
import type { JSX } from "react";
import { useStudents, useDeleteStudent } from "../api/student.api";

export function StudentListPage(): JSX.Element {
  const { data: students, isLoading, isError, error } = useStudents();
  const deleteMutation = useDeleteStudent();

  if (isLoading) {
    return <div className="p-4 text-gray-600">Завантаження списку студентів...</div>;
  }

  if (isError) {
    return (
      <div className="p-4 text-red-500">
        Помилка: {error?.message ?? "Не вдалося завантажити студентів"}
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      {/* Заголовок та кнопка додавання */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Студенти</h1>

        <Link
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 transition-colors"
          to="/student/new"
        >
          ➕ Додати студента
        </Link>
      </div>

      {/* Таблиця */}
      <div className="overflow-hidden border border-gray-300 rounded-lg shadow-sm">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 w-20">ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">ПІБ</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Спеціальність</th>
              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700 w-48">Дії</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {/* Використовуємо any, щоб уникнути помилок TS при перевірці різних регістрів */}
            {students?.map((student: any) => (
              <tr key={student.id || student.Id} className="hover:bg-gray-50 transition-colors">
                
                {/* ID: Перевіряємо id (Entity property) та Id (DB column) */}
                <td className="px-4 py-3 text-sm text-gray-900">
                  {student.id || student.Id}
                </td>

                {/* ПІБ: Перевіряємо fullname, Fullname, full_name */}
                <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                  {student.fullname || student.Fullname || student.full_name || "—"}
                </td>

                {/* Спеціальність: Це може бути вкладений об'єкт або просто ID */}
                <td className="px-4 py-3 text-sm text-gray-600">
                  {student.specialition?.name || student.specialition?.Name || 
                   student.specialition_name || 
                   (student.specialitionId ? `ID: ${student.specialitionId}` : "Не вказано")}
                </td>

                <td className="px-4 py-3 text-sm text-center">
                  <div className="flex justify-center gap-4">
                    {/* Кнопка редагування */}
                    <Link
                      className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                      params={{ studentid: String(student.id || student.Id) }}
                      to="/student/$studentid"
                    >
                      ✏ Редагувати
                    </Link>

                    {/* Кнопка видалення */}
                    <button
                      className="text-red-600 hover:text-red-800 font-medium hover:underline"
                      onClick={() => {
                        const id = Number(student.id || student.Id);
                        const name = student.fullname || student.Fullname;
                        if (confirm(`Видалити студента "${name}"?`)) {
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

            {students?.length === 0 && (
              <tr>
                <td className="py-8 text-center text-gray-500" colSpan={4}>
                  Студентів ще не додано.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}