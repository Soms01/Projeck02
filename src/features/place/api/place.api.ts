import {useQuery,useMutation,useQueryClient,type UseQueryResult,type UseMutationResult,} from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import type { Place, CreatePlace, UpdatePlace } from "../types/index";

export const getPlaces = async (): Promise<Array<Place>> => {
  const response = await apiClient.get("/practice_place");
  return response.data;
};

export const getPlaceById = async (id: number): Promise<Place> => {
  const response = await apiClient.get(`/practice_place/${id}`);
  return response.data;
};

export const createPlace = async (payload: CreatePlace): Promise<Place> => {
  const response = await apiClient.post("/practice_place", payload);
  return response.data;
};

export const updatePlace = async ({
  id,
  data,
}: {
  id: number;
  data: UpdatePlace;
}): Promise<Place> => {
  const response = await apiClient.patch(`/practice_place/${id}`, data);
  return response.data;
};

export const deletePlace = async (id: number): Promise<void> => {
  await apiClient.delete(`/practice_place/${id}`);
};


export const usePlaces = (): UseQueryResult<Array<Place>> =>
  useQuery({
    queryKey: ["practice_place"],
    queryFn: getPlaces,
  });

export const usePlace = (id: number): UseQueryResult<Place> =>
  useQuery({
    queryKey: ["practice_place", id],
    queryFn: () => getPlaceById(id),
    enabled: Boolean(id),
  });

export const useCreatePlace = (): UseMutationResult<Place, unknown, CreatePlace> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPlace,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["practice_place"] });
    },
  });
};

export const useUpdatePlace = (): UseMutationResult<
  Place,
  unknown,
  { id: number; data: UpdatePlace }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updatePlace,
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: ["practice_place"] });
      void queryClient.setQueryData(["practice_place", updated.id], updated);
    },
  });
};

export const useDeletePlace = (): UseMutationResult<void, unknown, number> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deletePlace,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["practice_place"] });
    },
  });
};