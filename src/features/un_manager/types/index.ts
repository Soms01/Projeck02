export interface Manager {
  id: number;
  full_name: string;
  facultation_id?: number;
  facultation_name?:string;
}

export interface CreateManager {
  full_name: string;
  facultation_id: number;
}

export interface UpdateManager extends Partial<CreateManager> {}