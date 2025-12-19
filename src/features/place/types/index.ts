export interface Place {
  id: number;
  name: string;
  city_id: number;
  description: string;
  popularity: number;
  average_rating: number;
  city_name?: string;
}

export interface CreatePlace {
  name: string;
  city_id: number;
  description?: string;
  popularity?: number;
}

export interface UpdatePlace extends Partial<CreatePlace> {}