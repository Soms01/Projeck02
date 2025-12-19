import {useQuery,useMutation,useQueryClient,type UseQueryResult,type UseMutationResult,} from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import type { Spec, CreateSpec, UpdateSpec } from "../types/index";

export const getSpecs = async (): Promise<Array<Spec>> => {
  const response = await apiClient.get("/specialization");
  return response.data;
};

export const getSpecById = async (id: number): Promise<Spec> => {
  const response = await apiClient.get(`/specialization/${id}`);
  return response.data;
};

export const createSpec = async (payload: CreateSpec): Promise<Spec> => {
  const response = await apiClient.post("/specialization", payload);
  return response.data;
};

export const updateSpec = async ({
  id,
  data,
}: {
  id: number;
  data: UpdateSpec;
}): Promise<Spec> => {
  const response = await apiClient.patch(`/specialization/${id}`, data);
  return response.data;
};

export const deleteSpec = async (id: number): Promise<void> => {
  await apiClient.delete(`/specialization/${id}`);
};


export const useSpecs = (): UseQueryResult<Array<Spec>> =>
  useQuery({
    queryKey: ["specialization"],
    queryFn: getSpecs,
  });

export const useSpec = (id: number): UseQueryResult<Spec> =>
  useQuery({
    queryKey: ["specialization", id],
    queryFn: () => getSpecById(id),
    enabled: Boolean(id),
  });

export const useCreateSpec = (): UseMutationResult<Spec, unknown, CreateSpec> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSpec,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["specialization"] });
    },
  });
};

export const useUpdateSpec = (): UseMutationResult<
  Spec,
  unknown,
  { id: number; data: UpdateSpec }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateSpec,
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: ["specialization"] });
      void queryClient.setQueryData(["specialization", updated.id], updated);
    },
  });
};

export const useDeleteSpec = (): UseMutationResult<void, unknown, number> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteSpec,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["specialization"] });
    },
  });
};