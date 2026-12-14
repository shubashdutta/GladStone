export type AdjustmentType = "earning" | "deduction";
export type ExitType = "resignation" | "termination";

export interface SettlementAdjustment {
  id: string;
  label: string;
  type: AdjustmentType;
  amount: number;
  remarks?: string;
}

export interface SettlementFormData {
  employee: string;
  exitType: ExitType;
  reason: string;
  lastWorkingDate: string;
  gratuityOverride: number;
  leaveEncashmentDays: number;
  adjustments: SettlementAdjustment[];
}

export interface SettlementRecord extends SettlementFormData {
  _id: string;
  employeeName: string;
  totalEarnings: number;
  totalDeductions: number;
  netPayable: number;
  status?: string;
  createdAt?: string;
}

export interface SettlementBreakdown {
  gratuity: number;
  earnings: number;
  deductions: number;
  netTotal: number;
}

export interface EmployeeOption {
  _id: string;
  name: string;
}

export interface SettlementSummaryData {
  totalEarnings: number;
  totalDeductions: number;
  totalNet: number;
}

