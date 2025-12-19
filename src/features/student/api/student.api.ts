import {useQuery,useMutation,useQueryClient,type UseQueryResult,type UseMutationResult,} from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import type { Student, CreateStudent, UpdateStudent } from "../types/index";

export const getStudents = async (): Promise<Array<Student>> => {
  const response = await apiClient.get("/student");
  return response.data;
};

export const getStudentById = async (id: number): Promise<Student> => {
  const response = await apiClient.get(`/student/${id}`);
  return response.data;
};

export const createStudent = async (payload: CreateStudent): Promise<Student> => {
  const response = await apiClient.post("/student", payload);
  return response.data;
};

export const updateStudent = async ({
  id,
  data,
}: {
  id: number;
  data: UpdateStudent;
}): Promise<Student> => {
  const response = await apiClient.patch(`/student/${id}`, data);
  return response.data;
};

export const deleteStudent = async (id: number): Promise<void> => {
  await apiClient.delete(`/student/${id}`);
};


export const useStudents = (): UseQueryResult<Array<Student>> =>
  useQuery({
    queryKey: ["student"],
    queryFn: getStudents,
  });

export const useStudent = (id: number): UseQueryResult<Student> =>
  useQuery({
    queryKey: ["student", id],
    queryFn: () => getStudentById(id),
    enabled: Boolean(id),
  });

export const useCreateStudent = (): UseMutationResult<Student, unknown, CreateStudent> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createStudent,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["student"] });
    },
  });
};

export const useUpdateStudent = (): UseMutationResult<
  Student,
  unknown,
  { id: number; data: UpdateStudent }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateStudent,
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: ["student"] });
      void queryClient.setQueryData(["student", updated.Id], updated);
    },
  });
};

export const useDeleteStudent = (): UseMutationResult<void, unknown, number> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteStudent,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["student"] });
    },
  });
};