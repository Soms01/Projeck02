export interface Rating {
  id: number;
  placeId: number;
  studentId: number;
  rating: number;
}

export interface CreateRating {
  placeId: number;
  studentId: number;
  rating: number;
}

export interface UpdateRating {
  rating?: number;
}