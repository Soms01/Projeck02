export interface Task {
  id: number;
  applicationId: number;
  name: string;
  rating?: number;
}

export interface CreateTask {
  applicationId: number;
  name: string;
}

export interface UpdateTask {
  name?: string;
  rating?: number;
}