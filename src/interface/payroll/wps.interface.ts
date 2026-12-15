export interface IWpsCompanyMetadata {
  companyMol?: string;
  companyName?: string;
  totalSalaryOfFile?: number;
  companySta?: string;
}

export interface IWpsEmployeeRow {
  _id?: string;
  payrollId?: string;
  employeeName?: string;
  employeeMol?: string;
  employeeAccountNumber?: string;
  fromDate?: string;
  toDate?: string;
  daysOnLeave?: number;
  agentRoutingCode?: string;
  fixedSalary?: number;
  hra?: number;
  mda?: number;
  oa?: number;
  ota?: number;
  cna?: number;
  le?: number;
  apa?: number;
  totalSalaryOfEmployee?: number;
  status?: string;
  matched?: boolean;
  remarks?: string;
}

export interface IWpsImportPayload {
  file: File;
  /** Any day of the payroll month (YYYY-MM-DD); only used when the file has no To Date */
  date?: string;
}

export interface IWpsLinkedEmployee {
  _id?: string;
  payrollId?: string;
  employeeId?: string;
  employeeName?: string;
  name?: string;
  employeeMol?: string;
  molId?: string;
  agentRoutingCode?: string;
  routingCode?: string;
  amount?: number;
  totalSalaryOfEmployee?: number;
  wpsStatus?: string;
  status?: string;
  reason?: string;
  remarks?: string;
}

export interface IWpsEmployeeToAdd {
  name?: string;
  employeeName?: string;
  molId?: string;
  employeeMol?: string;
  routingCode?: string;
  agentRoutingCode?: string;
  amount?: number;
  totalSalaryOfEmployee?: number;
  reason?: string;
}

export interface IWpsReviewRow {
  _id?: string;
  payrollId?: string;
  employeeName?: string;
  name?: string;
  employeeMol?: string;
  molId?: string;
  amount?: number;
  payrollAmount?: number;
  wpsStatus?: string;
  status?: string;
  reason?: string;
  remarks?: string;
}

export interface IWpsImportRowError {
  row?: number;
  employeeMol?: string;
  employeeName?: string;
  message: string;
}

export interface IWpsImportSummary {
  company?: IWpsCompanyMetadata;
  rows?: IWpsEmployeeRow[];
  linkedEmployees?: IWpsLinkedEmployee[];
  employeesToAdd?: IWpsEmployeeToAdd[];
  reviewRows?: IWpsReviewRow[];
  rowsForReview?: IWpsReviewRow[];
  importedCount?: number;
  matchedCount?: number;
  unmatchedCount?: number;
  errors?: IWpsImportRowError[];
}

export interface IWpsImportResponse extends IWpsImportSummary {
  success: boolean;
  message?: string;
  data?: IWpsImportSummary;
}
