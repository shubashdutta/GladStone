export interface ICompaniesRoot {
  success: boolean;
  companies: ICompanies;
}

export interface ICompanies {
  results: ICompaniesResult[];
  totalPages: number;
  currentPage: number;
  totalCount: number;
}

export interface ICompaniesResult {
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
  type?: string;
  employees: ICompaniesEmployee[];
  employeeCount: number;
}

export interface ICompaniesEmployee {
  employeeCount: number;
}
