export interface IPayrollDetailRoot {
  success: boolean;
  payroll: IPayrollDetailPayroll;
}

export interface IPayrollDetailPayroll {
  _id: string;
  employee: IPayrollDetailEmployee;
  client: IPayrollDetailClient;
  workStation: IPayrollDetailWorkStation;
  company: IPayrollDetailCompany;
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
  totalDeductAmount: number;
  fine: number;
  paidLeaveAmount: number;
  workingDays: number;
  workingHours: number;
  salaryMonth: string;
  generatedDate: string;
  status: string;
  generatedBy: string;
  isDeleted: boolean;
  __v: number;
  createdAt: string;
  updatedAt: string;
  approvedDate: string;
}

export interface IPayrollDetailEmployee {
  _id: string;
  name: string;
  email: string;
  passport: IPayrollDetailPassport;
  emirateId: IPayrollDetailEmirateId;
  entryPermit: IPayrollDetailEntryPermit;
}

export interface IPayrollDetailPassport {
  idNumber: string;
  issueDate: string;
  expiryDate: string;
  documents: string[];
  _id: string;
}

export interface IPayrollDetailEmirateId {
  idNumber: string;
  issueDate: string;
  expiryDate: string;
  documents: string[];
  _id: string;
}

export interface IPayrollDetailEntryPermit {
  idNumber: string;
  issueDate: string;
  expiryDate: string;
  documents: string[];
  _id: string;
}

export interface IPayrollDetailClient {
  _id: string;
  name: string;
}

export interface IPayrollDetailWorkStation {
  _id: string;
  name: string;
}

export interface IPayrollDetailCompany {
  _id: string;
  name: string;
}
