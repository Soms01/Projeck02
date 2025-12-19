import {useQuery,useMutation,useQueryClient,type UseQueryResult,type UseMutationResult,} from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import type { Rating, CreateRating, UpdateRating } from "../types/index";

export const getRatings = async (): Promise<Array<Rating>> => {
  const response = await apiClient.get("/practice_place_rating");
  return response.data;
};

export const getRatingById = async (id: number): Promise<Rating> => {
  const response = await apiClient.get(`/practice_place_rating/${id}`);
  return response.data;
};

export const createRating = async (payload: CreateRating): Promise<Rating> => {
  const response = await apiClient.post("/practice_place_rating", payload);
  return response.data;
};

export const updateRating = async ({
  id,
  data,
}: {
  id: number;
  data: UpdateRating;
}): Promise<Rating> => {
  const response = await apiClient.patch(`/practice_place_rating/${id}`, data);
  return response.data;
};

export const deleteRating = async (id: number): Promise<void> => {
  await apiClient.delete(`/practice_place_rating/${id}`);
};


export const useRatings = (): UseQueryResult<Array<Rating>> =>
  useQuery({
    queryKey: ["practice_place_rating"],
    queryFn: getRatings,
  });

export const useRating = (id: number): UseQueryResult<Rating> =>
  useQuery({
    queryKey: ["practice_place_rating", id],
    queryFn: () => getRatingById(id),
    enabled: Boolean(id),
  });

export const useCreateRating = (): UseMutationResult<Rating, unknown, CreateRating> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createRating,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["practice_place_rating"] });
    },
  });
};

export const useUpdateRating = (): UseMutationResult<
  Rating,
  unknown,
  { id: number; data: UpdateRating }
> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateRating,
    onSuccess: (updated) => {
      void queryClient.invalidateQueries({ queryKey: ["practice_place_rating"] });
      void queryClient.setQueryData(["practice_place_rating", updated.id], updated);
    },
  });
};

export const useDeleteRating = (): UseMutationResult<void, unknown, number> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteRating,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["practice_place_rating"] });
    },
  });
};