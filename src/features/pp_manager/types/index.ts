export interface Manager {
  id: number;
  full_name: string;
  place_id: number;

  place_name?: string;
}

export interface CreateManager {
  full_name: string;
  place_id: number;
}

export interface UpdateManager extends Partial<CreateManager> {}