export interface City {
  id: number;
  name: string;
}

export interface CreateCity {
  name: string;
}

export interface UpdateCity extends Partial<CreateCity> {}