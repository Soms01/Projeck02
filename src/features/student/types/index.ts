export interface Student {
  Id: number;
  fullname: string;
  specialitionId: number;
  specialition_name?: string;
  group?: string;
}

export interface CreateStudent {
  fullname: string;
  specialitionId: number;
}

export interface UpdateStudent {
  fullname?: string;
  specialitionId?: number;
}