import {useQuery,useMutation,useQueryClient,type UseQueryResult,type UseMutationResult,} from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import type { City, CreateCity, UpdateCity } from "../types/index";

export const getCities = async (): Promise<Array<City>> => {
  const response = await apiClient.get("/city");
  return response.data;
};

export const getCityById = async (id: number): Promise<City> => {
  const response = await apiClient.get(`/city/${id}`);
  return response.data;
};

export const createCity = async (payload: CreateCity): Promise<City> => {
  const response = await apiClient.post("/city", payload);
  return response.data;
};

export const updateCity = async ({
  id,
  data,
}: {
  id: number;
  data: UpdateCity;
}): Promise<City> => {
  const response = await apiClient.put(`/city/${id}`, data);
  return response.data;
};

export const deleteCity = async (id: number): Promise<void> => {
  await apiClient.delete(`/city/${id}`);
};


export const useCities = (): UseQueryResult<Array<City>> =>
  useQuery({
    queryKey: ["city"],
    queryFn: getCities,
  });

export const useCity = (id: number): UseQueryResult<City> =>
  useQuery({
    queryKey: ["city", id],
    queryFn: () => getCityById(id),
    enabled: Boolean(id),
  });

export const useCreateCity = (): UseMutationResult<City, unknown, CreateCity> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCity,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["city"] });
    },
  });
};

export const useUpdateCity = (): UseMutationResult<
  City,
  unknown,
  { id: number; data: UpdateCity }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateCity,
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: ["city"] });
      void queryClient.setQueryData(["city", updated.id], updated);
    },
  });
};

export const useDeleteCity = (): UseMutationResult<void, unknown, number> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCity,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["city"] });
    },
  });
};