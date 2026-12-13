import React from "react";
import type { SettlementSummaryData } from "./SettlementTypes";

interface SettlementSummaryProps {
  count: number;
  summary: SettlementSummaryData;
}

const SettlementSummary: React.FC<SettlementSummaryProps> = ({ count, summary }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4">
      <p className="text-xs font-medium text-slate-500">Settlements</p>
      <p className="text-xl font-bold text-slate-900 mt-1">{count}</p>
    </div>
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4">
      <p className="text-xs font-medium text-slate-500">Adjustment Earnings</p>
      <p className="text-xl font-bold text-emerald-700 mt-1">+{summary.totalEarnings.toLocaleString()}</p>
    </div>
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4">
      <p className="text-xs font-medium text-slate-500">Adjustment Deductions</p>
      <p className="text-xl font-bold text-rose-600 mt-1">-{summary.totalDeductions.toLocaleString()}</p>
    </div>
    <div className="bg-[#064e3b] rounded-2xl p-4 text-white">
      <p className="text-xs font-medium text-emerald-100/80">Total Net Payable</p>
      <p className="text-xl font-bold mt-1">{summary.totalNet.toLocaleString()}</p>
    </div>
  </div>
);

export default SettlementSummary;
