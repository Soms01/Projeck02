export interface Spec {
  id: number;
  name: string;
  code: string;
  facultation_id: number;
  facultation_name?: string;
}

export interface CreateSpec {
  name: string;
  code: string;
  facultation_id: number;
}

export interface UpdateSpec extends Partial<CreateSpec> {}