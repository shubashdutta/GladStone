export interface IPayrollStatsRoot {
  success: boolean;
  payrollsStats: IPayrollStatsPayrollsStats;
}

export interface IPayrollStatsPayrollsStats {
  totalNetSalary: number;
  totalPaidEmployees: number;
  wps: IPayrollStatsWps;
  cash: IPayrollStatsCash;
  monthLabel: string;
}

export interface IPayrollStatsWps {
  count: number;
  amount: string;
  percentage: string;
}

export interface IPayrollStatsCash {
  count: number;
  amount: string;
  percentage: string;
}
