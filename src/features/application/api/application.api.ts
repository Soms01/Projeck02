import {useQuery,useMutation,useQueryClient,type UseQueryResult,type UseMutationResult,} from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import type {Application,CreateApplication,UpdateApplication} from "../types/index";

export const getApplications = async (): Promise<Array<Application>> => {
  const response = await apiClient.get("/application");
  return response.data;
};

export const getApplicationById = async (id: number): Promise<Application> => {
  const response = await apiClient.get(`/application/${id}`);
  return response.data;
};

export const createApplication = async (
  payload: CreateApplication
): Promise<Application> => {
  const response = await apiClient.post("/application", payload);
  return response.data;
};

export const updateApplication = async ({
  id,
  data,
}: {
  id: number;
  data: UpdateApplication;
}): Promise<Application> => {
  const response = await apiClient.patch(`/application/${id}`, data);
  return response.data;
};

export const deleteApplication = async (id: number): Promise<void> => {
  await apiClient.delete(`/application/${id}`);
};

export const useApplications = (): UseQueryResult<Array<Application>> =>
  useQuery({
    queryKey: ["application"],
    queryFn: getApplications,
  });

export const useApplication = (id: number): UseQueryResult<Application> =>
  useQuery({
    queryKey: ["application", id],
    queryFn: () => getApplicationById(id),
    enabled: Boolean(id),
  });

export const useCreateApplication = (): UseMutationResult<
  Application,
  unknown,
  CreateApplication
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createApplication,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["application"] });
    },
  });
};

export const useUpdateApplication = (): UseMutationResult<
  Application,
  unknown,
  { id: number; data: UpdateApplication }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateApplication,
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: ["application"] });
      void queryClient.setQueryData(["application", updated.id], updated);
    },
  });
};

export const useDeleteApplication = (): UseMutationResult<void, unknown, number> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteApplication,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["application"] });
    },
  });
};