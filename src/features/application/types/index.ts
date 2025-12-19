

export interface Application {
  id: number;
  student_id: number;
  place_id: number;
  un_manager_id?: number;
  pp_manager_id?: number;
  practice_type: string;
  date_from: string;
  date_to: string;
  report_url?: string;
  student_name?: string;
  place_name?: string;
}

export interface CreateApplication {
  student_id: number;
  place_id: number;
  practice_type: string;
  date_from: string;
  date_to: string;
}

export interface UpdateApplication {
  un_manager_id?: number;
  pp_manager_id?: number;
  report_url?: string;
  date_from?: string;
  date_to?: string;
}