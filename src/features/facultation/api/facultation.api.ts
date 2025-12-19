import {useQuery,useMutation,useQueryClient,type UseQueryResult,type UseMutationResult,} from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import type { Fac, CreateFac, UpdateFac } from "../types/index";

export const getFacs = async (): Promise<Array<Fac>> => {
  const response = await apiClient.get("/facultation");
  return response.data;
};

export const getFacById = async (id: number): Promise<Fac> => {
  const response = await apiClient.get(`/facultation/${id}`);
  return response.data;
};

export const createFac = async (payload: CreateFac): Promise<Fac> => {
  const response = await apiClient.post("/facultation", payload);
  return response.data;
};

export const updateFac = async ({
  id,
  data,
}: {
  id: number;
  data: UpdateFac;
}): Promise<Fac> => {
  const response = await apiClient.put(`/facultation/${id}`, data);
  return response.data;
};

export const deleteFac = async (id: number): Promise<void> => {
  await apiClient.delete(`/facultation/${id}`);
};


export const useFacs = (): UseQueryResult<Array<Fac>> =>
  useQuery({
    queryKey: ["facultation"],
    queryFn: getFacs,
  });

export const useFac = (id: number): UseQueryResult<Fac> =>
  useQuery({
    queryKey: ["facultation", id],
    queryFn: () => getFacById(id),
    enabled: Boolean(id),
  });

export const useCreateFac = (): UseMutationResult<Fac, unknown, CreateFac> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createFac,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["facultation"] });
    },
  });
};

export const useUpdateFac = (): UseMutationResult<
  Fac,
  unknown,
  { id: number; data: UpdateFac }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateFac,
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: ["facultation"] });
      void queryClient.setQueryData(["facultation", updated.id], updated);
    },
  });
};

export const useDeleteFac = (): UseMutationResult<void, unknown, number> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteFac,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["facultation"] });
    },
  });
};