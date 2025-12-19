import {useQuery,useMutation,useQueryClient,type UseQueryResult,type UseMutationResult,} from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import type { Task, CreateTask, UpdateTask } from "../types/index";

export const getTasks = async (): Promise<Array<Task>> => {
  const response = await apiClient.get("/task");
  return response.data;
};

export const getTaskById = async (id: number): Promise<Task> => {
  const response = await apiClient.get(`/task/${id}`);
  return response.data;
};

export const createTask = async (payload: CreateTask): Promise<Task> => {
  const response = await apiClient.post("/task", payload);
  return response.data;
};

export const updateTask = async ({
  id,
  data,
}: {
  id: number;
  data: UpdateTask;
}): Promise<Task> => {
  const response = await apiClient.patch(`/task/${id}`, data);
  return response.data;
};

export const deleteTask = async (id: number): Promise<void> => {
  await apiClient.delete(`/task/${id}`);
};

export const useTasks = (): UseQueryResult<Array<Task>> =>
  useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

export const useTask = (id: number): UseQueryResult<Task> =>
  useQuery({
    queryKey: ["task", id],
    queryFn: () => getTaskById(id),
    enabled: Boolean(id),
  });

export const useCreateTask = (): UseMutationResult<Task, unknown, CreateTask> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};

export const useUpdateTask = (): UseMutationResult<
  Task,
  unknown,
  { id: number; data: UpdateTask }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateTask,
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: ["tasks"] });
      void queryClient.setQueryData(["task", updated.id], updated);
    },
  });
};

export const useDeleteTask = (): UseMutationResult<void, unknown, number> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};