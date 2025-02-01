export interface Root {
  success: boolean;
  attendances: Attendances;
}

export interface Attendances {
  results: Result[];
  totalPages: number;
  currentPage: number;
  totalCount: number;
}

export interface Result {
  _id: string;
  employee: Employee;
  client: Client;
  workStation: WorkStation;
  checkIn: string;
  isLate: boolean;
  checkOut: string;
  extraHour: number;
  regularHour: number;
  totalHour: number;
  job: Job;
}

export interface Employee {
  _id: string;
  name: string;
}

export interface Client {
  _id: string;
  clientName: string;
}

export interface WorkStation {
  _id: string;
  name: string;
  location: string;
}

export interface Job {
  title: string;
}
