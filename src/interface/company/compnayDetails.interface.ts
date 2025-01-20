export interface Root {
  success: boolean;
  company: ICompany;
}

export interface ICompany {
  _id: string;
  companyName: string;
  taxNumber: string;
  contactPersonMobile: string;
  contactPersonName: string;
  companyEmail: string;
  companyPhoneNumber: string;
  state: string;
  city: string;
  street: string;
  area: string;
  logo: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  type: string;
  companyBranchList: ICompanyBranchList[];
  employeesList: IEmployeesList[];
  clientList: IClientList[];
}

export interface ICompanyBranchList {
  _id: string;
  company: string;
  branchName: string;
  branchEmail: string;
  contactPersonMobile: string;
  contactPersonName: string;
  state: string;
  city: string;
  street: string;
  area: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  branchPhoneNumber: string;
  taxNumber: string;
}

export interface IEmployeesList {
  _id: string;
  name: string;
  contact: string;
  email: string;
  passport: IPassport;
  emirateId?: IEmirateId;
  visaId?: string;
  profile: string;
  client: string;
  entryPermit?: IEntryPermit;
  joiningDate?: string;
}

export interface IPassport {
  idNumber: string;
  issueDate: string;
  expiryDate: string;
  documents: any[];
  _id: string;
}

export interface IEmirateId {
  idNumber: string;
  issueDate: string;
  expiryDate: string;
  documents: any[];
  _id: string;
}

export interface IEntryPermit {
  idNumber: string;
  issueDate: string;
  expiryDate: string;
  documents: string[];
  _id: string;
}

export interface IClientList {
  _id: string;
  clientName: string;
  taxNumber: string;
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
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}
