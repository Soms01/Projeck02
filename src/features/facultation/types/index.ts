export interface Fac {
  id: number;
  name: string;
}

export interface CreateFac {
  name: string;
}

export interface UpdateFac extends Partial<CreateFac> {}