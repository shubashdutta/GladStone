import React from "react";
import type { SettlementRecord } from "./SettlementTypes";

export interface SettlementBreakdown {
  gratuity: number;
  earnings: number;
  deductions: number;
  netTotal: number;
}

interface SettlementDirectoryProps {
  records: SettlementRecord[];
  selectedId: string | null;
  editingId: string | null;
  searchQuery: string;
  exitFilter: string;
  busyId?: string | null;

  getBreakdown: (record: SettlementRecord) => SettlementBreakdown;

  onSearchChange: (value: string) => void;
  onFilterChange: (value: string) => void;
  onSelect: (id: string) => void;
  onEdit: (record: SettlementRecord) => void;
  onDelete: (record: SettlementRecord) => void;
  onApprove: (record: SettlementRecord) => void;
  onPay: (record: SettlementRecord) => void;
}

const filters = [
  ["all", "All"],
  ["resignation", "Resignation"],
  ["termination", "Termination"],
] as const;

const getStatusBadge = (status?: string) => {
  const normalized = (status ?? "pending").toLowerCase();

  if (normalized === "paid") {
    return "bg-emerald-100 text-[#064e3b]";
  }
  if (normalized === "approved") {
    return "bg-amber-100 text-amber-800";
  }
  return "bg-slate-100 text-slate-600";
};

const SettlementDirectory: React.FC<SettlementDirectoryProps> = ({
  records,
  selectedId,
  editingId,
  searchQuery,
  exitFilter,
  busyId = null,
  getBreakdown,
  onSearchChange,
  onFilterChange,
  onSelect,
  onEdit,
  onDelete,
  onApprove,
  onPay,
}) => {
  return (
    <div className="lg:col-span-7 space-y-4">
      {/* Search */}
      <input
        type="text"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search settlements by employee, exit type, or reason..."
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#FF6B35] focus:ring-2 focus:ring-[#FF6B35]/20"
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {filters.map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => onFilterChange(value)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              exitFilter === value
                ? "bg-[#064e3b] text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Records */}
      {records.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No settlement records found.
        </div>
      ) : (
        <div className="space-y-3">
          {records.map((record) => {
            const breakdown = getBreakdown(record);
            const isRowBusy = busyId === record._id;
            const statusLower = (record.status ?? "pending").toLowerCase();
            const isPaid = statusLower === "paid";
            const isApproved = statusLower === "approved" || isPaid;

            return (
              <div
                key={record._id}
                onClick={() => onSelect(record._id)}
                className={`cursor-pointer rounded-xl border bg-white p-4 transition ${
                  selectedId === record._id
                    ? "border-[#064e3b] ring-2 ring-[#064e3b]/15"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-slate-900">
                        {record.employeeName || String(record.employee)}
                      </p>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${getStatusBadge(
                          record.status,
                        )}`}
                      >
                        {record.status || "pending"}
                      </span>
                    </div>

                    <p className="mt-1 text-xs capitalize text-slate-500">
                      {record.exitType} · LWD: {record.lastWorkingDate || "—"}
                    </p>
                    {record.reason && (
                      <p className="mt-1 text-xs text-slate-500 line-clamp-1">
                        {record.reason}
                      </p>
                    )}
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-400">Net Payable</p>
                    <p className="font-bold text-slate-900">
                      {breakdown.netTotal.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Action buttons */}
                <div
                  className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3"
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Approve: PATCH /final-settlement/{id}/approve */}
                    {!isApproved && (
                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={() => onApprove(record)}
                        title="Approve settlement"
                        aria-label="Approve settlement"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#064e3b] transition hover:bg-emerald-100 disabled:opacity-50"
                      >
                        <span>✓</span>
                        <span>Approve</span>
                      </button>
                    )}

                    {/* Pay: PATCH /final-settlement/{id}/pay */}
                    {!isPaid && (
                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={() => onPay(record)}
                        title="Record cash payment and close account"
                        aria-label="Record cash payment and close account"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#064e3b] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#064e3b]/90 disabled:opacity-50"
                      >
                        <span>💵</span>
                        <span>Pay</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {!isPaid && (
                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={() => onEdit(record)}
                        title="Edit settlement"
                        aria-label="Edit settlement"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                      >
                        <span>✎</span>
                        <span>Edit</span>
                      </button>
                    )}

                    {/* Delete / Cancel: DELETE /final-settlement/{id} */}
                    {!isPaid && (
                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={() => onDelete(record)}
                        title="Cancel settlement (unpaid only)"
                        aria-label="Cancel settlement"
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-50 disabled:opacity-50"
                      >
                        <span>🗑</span>
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>

                {editingId === record._id && (
                  <p className="mt-2 text-xs font-medium text-[#FF6B35]">
                    Currently editing in form
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SettlementDirectory;
