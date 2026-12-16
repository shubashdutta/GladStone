export interface IPayrollRoot {
  success: boolean;
  payrolls: IPayrolls;
}

export interface IPayrolls {
  results: IPayrollResult[];
  totalPages: number;
  currentPage: number;
  totalCount: number;
}

export interface IPayrollResult {
  _id: string;
  employee: IPayrollEmployee;
  client: IPayrollClient;
  workStation: IPayrollWorkStation;
  company: IPayrollCompany;
  vendor?: { _id: string; companyName: string } | null;
  totalPresentDay: number;
  advanceSalaryAmount: number;
  leaveTaken: number;
  totalLeaveAvailable: number;
  basicSalary: number;
  dailyRate: number;
  hourlyRate: number;
  salaryAmountBasedOnAttendance: number;
  totalAllowanceAmount: number;
  netSalary: number;
  totalGrossSalary: number;
  leaveDeductAmount: number;
  overTimeAmount: number;
  overTimeInDays: number;
  totalDeductAmount: number;
  fine: number;
  paidLeaveAmount: number;
  workingDays: number;
  workingHours: number;
  salaryMonth: string;
  generatedDate: string;
  dueSalary: number;
  generatedBy: string;
  isDeleted: boolean;
  __v: number;
  createdAt: string;
  updatedAt: string;
}

export interface IPayrollEmployee {
  _id: string;
  name: string;
  email: string;
  passport: IPayrollPassport;
  entryPermit: IPayrollEntryPermit;
}

export interface IPayrollPassport {
  idNumber: string;
  issueDate: string;
  expiryDate: string;
  documents: string[];
  _id: string;
}

export interface IPayrollEntryPermit {
  idNumber: string;
  issueDate: string;
  expiryDate: string;
  documents: string[];
  _id: string;
}

export interface IPayrollClient {
  _id: string;
  name: string;
}

export interface IPayrollWorkStation {
  _id: string;
  name: string;
}

export interface IPayrollCompany {
  _id: string;
  name: string;
}
