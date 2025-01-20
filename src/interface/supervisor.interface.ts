export interface Root {
  success: boolean;
  supervisors: Supervisors;
}

export interface Supervisors {
  results: ISupervisorResult[];
  totalPages: number;
  currentPage: number;
  totalCount: number;
}

export interface ISupervisorResult {
  _id: string;
  client: Client;
  workStation: WorkStation;
  name: string;
  email: string;
}

export interface Client {
  _id: string;
  name: string;
}

export interface WorkStation {
  _id: string;
  name: string;
}
