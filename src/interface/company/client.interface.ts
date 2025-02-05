export interface IClient {
  success: boolean;
  clients: IClientData;
}

export interface IClientData {
  results: IClientResult[];
  totalPages: number;
  currentPage: number;
  totalCount: number;
}

export interface IClientResult {
  _id: string;
  clientName: string;
  jobType: string;
  suppliedManPower: number;
  workingHours: number;
  workingDays: number;
  holidays: number;
  payRate: number;
  monthlySalary: number;
  state: string;
  city: string;
  street: string;
  area: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  isActive: boolean;
  taxNumber: string;
  employees: IEmployee[];
  employeeCount: number;
}

export interface IEmployee {
  employeeCount: number;
}
