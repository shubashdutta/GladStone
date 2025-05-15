export interface Root {
  success: boolean;
  fines: IFines;
}

export interface IFines {
  results: IFinesResult[];
  totalPages: number;
  currentPage: number;
  totalCount: number;
}

export interface IFinesResult {
  _id: string;
  employee: IFinesEmployee;
  client: string;
  workStation: string;
  amount: number;
  reason: string;
  fineDate: Date;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface IFinesEmployee {
  _id: string;
  user: string;
  company: string;
  companyBranch: string;
  job: string;
  shift: string;
  workStation: string;
  workPlans: any[];
  name: string;
  contact: string;
  email: string;
  nationality: string;
  gender: string;
  passport: IFinesPassport;
  emirateId: IFinesEmirateId;
  visaId: string;
  workingHours: number;
  workingDays: number;
  workType: string;
  basicSalary: number;
  accumulateLeaveDays: number;
  allowance: any[];
  equipments: any[];
  profile: string;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  client: string;
  entryPermit: IFinesEntryPermit;
  joiningDate: string;
}

export interface IFinesPassport {
  idNumber: string;
  issueDate: string;
  expiryDate: string;
  documents: string[];
  _id: string;
}

export interface IFinesEmirateId {
  idNumber: string;
  issueDate: string;
  expiryDate: string;
  documents: string[];
  _id: string;
}

export interface IFinesEntryPermit {
  idNumber: string;
  issueDate: string;
  expiryDate: string;
  documents: string[];
  _id: string;
}
