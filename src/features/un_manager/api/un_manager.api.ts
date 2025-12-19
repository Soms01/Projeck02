import {useQuery,useMutation,useQueryClient,type UseQueryResult,type UseMutationResult,} from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import type { Manager, CreateManager, UpdateManager } from "../types/index";

export const getManagers = async (): Promise<Array<Manager>> => {
  const response = await apiClient.get("/university_manager");
  return response.data;
};

export const getManagerById = async (id: number): Promise<Manager> => {
  const response = await apiClient.get(`/university_manager/${id}`);
  return response.data;
};

export const createManager = async (payload: CreateManager): Promise<Manager> => {
  const response = await apiClient.post("/university_manager", payload);
  return response.data;
};

export const updateManager = async ({
  id,
  data,
}: {
  id: number;
  data: UpdateManager;
}): Promise<Manager> => {
  const response = await apiClient.patch(`/university_manager/${id}`, data);
  return response.data;
};

export const deleteManager = async (id: number): Promise<void> => {
  await apiClient.delete(`/university_manager/${id}`);
};

export const useManagers = (): UseQueryResult<Array<Manager>> =>
  useQuery({
    queryKey: ["university_manager"],
    queryFn: getManagers,
  });

export const useManager = (id: number): UseQueryResult<Manager> =>
  useQuery({
    queryKey: ["university_manager", id],
    queryFn: () => getManagerById(id),
    enabled: Boolean(id),
  });

export const useCreateManager = (): UseMutationResult<Manager, unknown, CreateManager> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createManager,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["university_manager"] });
    },
  });
};

export const useUpdateManager = (): UseMutationResult<
  Manager,
  unknown,
  { id: number; data: UpdateManager }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateManager,
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: ["university_manager"] });
      void queryClient.setQueryData(["university_manager", updated.id], updated);
    },
  });
};

export const useDeleteManager = (): UseMutationResult<void, unknown, number> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteManager,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["university_manager"] });
    },
  });
};