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

export interface IWpsReconciliationParams {
  date: string;
  company?: string | null;
  enabled?: boolean;
}

export interface IWpsReconciliationPeriod {
  salaryMonth?: string;
  startDate?: string;
  endDate?: string;
  totalDays?: number;
}

export interface IWpsReconciliationCountAmount {
  count?: number;
  amount?: number;
}

export interface IWpsReconciliationWpsSummary {
  count?: number;
  amount?: number;
  paid?: IWpsReconciliationCountAmount;
  pending?: IWpsReconciliationCountAmount;
  failed?: IWpsReconciliationCountAmount;
}

export interface IWpsReconciliationCashSummary {
  count?: number;
  amount?: number;
}

export interface IWpsReconciliationBankRows {
  total?: number;
  matched?: number;
  unmatched?: number;
  amountMismatch?: number;
  conflict?: number;
  [key: string]: number | undefined;
}

export interface IWpsReconciliationPayrollItem {
  _id?: string;
  employee?: { _id?: string; name?: string; employeeMol?: string };
  employeeName?: string;
  employeeMol?: string;
  company?: { _id?: string; name?: string; companyName?: string };
  netSalary?: number;
  amount?: number;
  wpsStatus?: string;
  paymentMethod?: string;
  bankName?: string;
  transactionReference?: string;
  remarks?: string;
}

export interface IWpsReconciliationExceptionItem {
  _id?: string;
  type?: "unmatched" | "amount_mismatch" | "conflict" | string;
  matchStatus?: string;
  employeeName?: string;
  name?: string;
  employeeMol?: string;
  molId?: string;
  routingCode?: string;
  agentRoutingCode?: string;
  bankAmount?: number;
  payrollAmount?: number;
  amount?: number;
  reason?: string;
  remarks?: string;
  status?: string;
}

export interface IWpsReconciliationData {
  period?: IWpsReconciliationPeriod;
  wps?: IWpsReconciliationWpsSummary;
  cash?: IWpsReconciliationCashSummary;
  bankRows?: IWpsReconciliationBankRows;
  pendingPayrolls?: IWpsReconciliationPayrollItem[];
  failedPayrolls?: IWpsReconciliationPayrollItem[];
  exceptions?: IWpsReconciliationExceptionItem[];
  employeesToAdd?: IWpsEmployeeToAdd[];
}

export interface IWpsReconciliationResponse {
  success: boolean;
  message?: string;
  reconciliation?: IWpsReconciliationData;
}

export interface WpsTransactionItem {
  _id: string;
  salaryMonth?: string;
  molPersonId?: string;
  iban?: string;
  name?: string;
  amount?: number;
  bankStatus?: string;
  bankReference?: string;
  valueDate?: string;
  remarks?: string;
  employee?: string;
  payroll?: string;
  matchStatus?: string;
  matchNote?: string;
  fileName?: string;
  importedAt?: string;
}

export interface WpsTransactionsResponse {
  success?: boolean;
  transactions: {
    items: WpsTransactionItem[];
    total: number;
  };
}

export interface IWpsTransactionsParams {
  date?: string;
  salaryMonth?: string;
  company?: string | null;
  matchStatus?: string;
  bankStatus?: string;
  search?: string;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

export interface AcceptBankAmountResponse {
  success?: boolean;
  message?: string;
  transactionId: string;
  payrollId: string;
  previousNetSalary: number;
  netSalary: number;
  bankStatus: string;
}
