import { useState } from "react";
import { FiDownload, FiRefreshCw } from "react-icons/fi";
import Heading from "../../components/table/Heading";
import { useWpsReconciliation } from "../../hooks/payroll/wpsReconciliation.hook";
import { useAcceptBankAmount } from "../../hooks/payroll/wpsTransactions.hook";
import { useDownloadWpsSif } from "../../hooks/payroll/wpsSif.hook";
import { useAuthContext } from "../../hooks/contextConsumer.hook";
import { formatDate } from "../../utils/date";
import WpsTransactionsTable from "./table/WpsTransactionsTable";
import PermissionWrapper from "../../layout/PermissionWrapper";
import { PERMISSION } from "../../config/permissions.config";
import {
  IWpsReconciliationExceptionItem,
  IWpsReconciliationPayrollItem,
  IWpsReconciliationPeriod,
} from "../../interface/payroll/wps.interface";

interface WpsReconciliationProps {
  company?: string;
}

type ActiveSection =
  | "pending"
  | "failed"
  | "exceptions"
  | "employeesToAdd"
  | "transactions";

const formatPeriod = (period?: IWpsReconciliationPeriod | null) => {
  if (!period || typeof period !== "object") return "—";
  const start = period.startDate
    ? formatDate(new Date(period.startDate), "YYYY-MM-DD")
    : "";
  const end = period.endDate
    ? formatDate(new Date(period.endDate), "YYYY-MM-DD")
    : "";

  const range = start && end ? `${start} → ${end}` : start || end;
  if (range) {
    return period.totalDays !== undefined
      ? `${range} (${period.totalDays} days)`
      : range;
  }
  return period.salaryMonth
    ? formatDate(new Date(period.salaryMonth), "MMM YYYY")
    : "—";
};

const WpsReconciliation: React.FC<WpsReconciliationProps> = ({ company }) => {
  const { globalCompany } = useAuthContext();
  const [date, setDate] = useState<string>(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [activeSection, setActiveSection] =
    useState<ActiveSection>("pending");
  const [acceptingId, setAcceptingId] = useState<string | null>(null);

  const { mutateAsync: acceptBankAmount, isPending: isAccepting } =
    useAcceptBankAmount();
  const { mutateAsync: downloadWpsSif, isPending: isDownloadingSif } =
    useDownloadWpsSif();

  const handleAcceptBankAmount = async (id: string) => {
    if (!window.confirm("Accept the bank amount for this transaction?")) return;
    setAcceptingId(id);
    try {
      await acceptBankAmount({ id });
    } finally {
      setAcceptingId(null);
    }
  };

  const resolvedCompany = company ?? (globalCompany || undefined);

  const { data, isLoading, isError, error, refetch, isFetching } =
    useWpsReconciliation({
      date,
      company: resolvedCompany,
    });

  const reconciliation = data?.reconciliation;
  const pendingPayrolls = Array.isArray(reconciliation?.pendingPayrolls)
    ? reconciliation.pendingPayrolls
    : [];
  const failedPayrolls = Array.isArray(reconciliation?.failedPayrolls)
    ? reconciliation.failedPayrolls
    : [];
  const exceptions = Array.isArray(reconciliation?.exceptions)
    ? reconciliation.exceptions
    : [];
  const employeesToAdd = Array.isArray(reconciliation?.employeesToAdd)
    ? reconciliation.employeesToAdd
    : [];
  const bankRows =
    reconciliation?.bankRows && typeof reconciliation.bankRows === "object"
      ? reconciliation.bankRows
      : {};
  const bankRowEntries = Object.entries(bankRows).filter(
    ([, val]) => typeof val === "number"
  );

  const renderPayrollRows = (items: IWpsReconciliationPayrollItem[]) => {
    if (items.length === 0) {
      return (
        <p className="text-sm text-gray-500 py-6 text-center">
          No records found.
        </p>
      );
    }
    return (
      <div className="overflow-x-auto border border-gray-200 rounded-xl bg-white">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-xs text-gray-600 uppercase">
            <tr>
              <th className="px-4 py-3">Employee</th>
              <th className="px-4 py-3">MOL ID</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((item, idx) => (
              <tr key={item._id || idx} className="odd:bg-white even:bg-[#f7f9fd]">
                <td className="px-4 py-3 font-medium text-gray-800">
                  {item.employee?.name || item.employeeName || "—"}
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {item.employee?.employeeMol || item.employeeMol || "—"}
                </td>
                <td className="px-4 py-3 text-gray-800">
                  {item.netSalary ?? item.amount ?? "—"}
                </td>
                <td className="px-4 py-3 capitalize text-gray-700">
                  {item.wpsStatus || item.paymentMethod || "—"}
                </td>
                <td className="px-4 py-3 text-gray-500">
                  {item.remarks || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderExceptions = (items: IWpsReconciliationExceptionItem[]) => {
    if (items.length === 0) {
      return (
        <p className="text-sm text-gray-500 py-6 text-center">
          No exceptions found.
        </p>
      );
    }
    return (
      <div className="overflow-x-auto border border-gray-200 rounded-xl bg-white">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-xs text-gray-600 uppercase">
            <tr>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Employee</th>
              <th className="px-4 py-3">MOL ID</th>
              <th className="px-4 py-3">Bank / Payroll</th>
              <th className="px-4 py-3">Reason</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((item, idx) => (
              <tr key={item._id || idx} className="odd:bg-white even:bg-[#f7f9fd]">
                <td className="px-4 py-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-medium">
                    {item.type || "exception"}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium text-gray-800">
                  {item.employeeName || item.name || "—"}
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {item.employeeMol || item.molId || "—"}
                </td>
                <td className="px-4 py-3 text-gray-800">
                  {item.bankAmount ?? item.amount ?? "—"} /{" "}
                  {item.payrollAmount ?? "—"}
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {item.reason || item.remarks || "—"}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {item._id &&
                    (item.matchStatus === "amount_mismatch" ||
                      item.type === "amount_mismatch") && (
                      <PermissionWrapper
                        permissions={[
                          PERMISSION.MANAGE_PAYROLL,
                          PERMISSION.UPDATE_PAYROLL,
                        ]}
                      >
                        <button
                          type="button"
                          onClick={() => handleAcceptBankAmount(item._id!)}
                          disabled={isAccepting && acceptingId === item._id}
                          className="px-2.5 py-1 rounded-lg bg-primary text-white text-xs font-medium hover:opacity-90 disabled:opacity-50"
                        >
                          {isAccepting && acceptingId === item._id
                            ? "Accepting..."
                            : "Accept Bank Amount"}
                        </button>
                      </PermissionWrapper>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="px-8 pb-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Heading heading="WPS Reconciliation" />
        <div className="text-xs text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg">
          Period: <span className="font-medium text-gray-900">{formatPeriod(reconciliation?.period)}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-3 bg-white p-4 rounded-xl border border-gray-200">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Payroll Date (YYYY-MM-DD)
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 focus:border-primary focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          disabled={!date || isFetching}
          className="px-3.5 py-2 rounded-lg border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 disabled:opacity-50"
        >
          <FiRefreshCw className={isFetching ? "animate-spin" : ""} />
          Refresh
        </button>
        <PermissionWrapper
          permissions={[PERMISSION.MANAGE_PAYROLL, PERMISSION.VIEW_PAYROLL]}
        >
          <button
            type="button"
            onClick={() => {
              if (!resolvedCompany || !date) return;
              downloadWpsSif({ date, company: resolvedCompany });
            }}
            disabled={!resolvedCompany || !date || isDownloadingSif}
            title={
              !resolvedCompany
                ? "Select a company to download SIF"
                : "Download WPS SIF file"
            }
            className="px-3.5 py-2 rounded-lg bg-primary text-white text-xs font-medium hover:opacity-90 flex items-center gap-1.5 disabled:opacity-50"
          >
            <FiDownload />
            {isDownloadingSif ? "Downloading..." : "Download SIF"}
          </button>
        </PermissionWrapper>
      </div>

      {isLoading ? (
        <div className="py-12 text-center text-sm text-gray-500 bg-white rounded-xl border border-gray-200">
          Loading reconciliation data...
        </div>
      ) : isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error instanceof Error
            ? error.message
            : "Failed to load WPS reconciliation."}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="text-xs text-gray-500">WPS Summary</div>
              <div className="text-lg font-semibold text-gray-900 mt-1">
                {reconciliation?.wps?.amount ?? 0} (
                {reconciliation?.wps?.count ?? 0})
              </div>
              <div className="text-xs text-gray-600 mt-1 space-y-0.5">
                <div>
                  Paid: {reconciliation?.wps?.paid?.count ?? 0} (
                  {reconciliation?.wps?.paid?.amount ?? 0})
                </div>
                <div>
                  Pending: {reconciliation?.wps?.pending?.count ?? 0} (
                  {reconciliation?.wps?.pending?.amount ?? 0})
                </div>
                <div>
                  Failed: {reconciliation?.wps?.failed?.count ?? 0} (
                  {reconciliation?.wps?.failed?.amount ?? 0})
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="text-xs text-gray-500">Cash Summary</div>
              <div className="text-lg font-semibold text-gray-900 mt-1">
                {reconciliation?.cash?.amount ?? 0}
              </div>
              <div className="text-xs text-gray-600 mt-1">
                Count: {reconciliation?.cash?.count ?? 0}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="text-xs text-gray-500">Bank Rows</div>
              <div className="text-lg font-semibold text-gray-900 mt-1">
                Total: {bankRows.total ?? 0}
              </div>
              <div className="text-xs text-gray-600 mt-1">
                {bankRowEntries.length > 0 ? (
                  <>
                    Matched: {bankRows.matched ?? 0} • Unmatched:{" "}
                    {bankRows.unmatched ?? 0}
                  </>
                ) : (
                  "No bank rows imported"
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-2">
            {(
              [
                {
                  key: "pending",
                  label: `Pending (${pendingPayrolls.length})`,
                },
                {
                  key: "failed",
                  label: `Failed (${failedPayrolls.length})`,
                },
                {
                  key: "exceptions",
                  label: `Exceptions (${exceptions.length})`,
                },
                {
                  key: "employeesToAdd",
                  label: `Employees to Add (${employeesToAdd.length})`,
                },
                {
                  key: "transactions",
                  label: "Transactions",
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveSection(tab.key)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium ${
                  activeSection === tab.key
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeSection === "pending" && renderPayrollRows(pendingPayrolls)}
          {activeSection === "failed" && renderPayrollRows(failedPayrolls)}
          {activeSection === "exceptions" && renderExceptions(exceptions)}
          {activeSection === "transactions" && (
            <WpsTransactionsTable
              company={resolvedCompany}
              defaultDate={date}
            />
          )}
          {activeSection === "employeesToAdd" &&
            (employeesToAdd.length === 0 ? (
              <p className="text-sm text-gray-500 py-6 text-center bg-white rounded-xl border border-gray-200">
                No unmatched employees to add.
              </p>
            ) : (
              <div className="space-y-2">
                {employeesToAdd.map((emp, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900"
                  >
                    <div className="font-medium">
                      {emp.name || emp.employeeName || "Unknown"}
                      {emp.molId || emp.employeeMol
                        ? ` • MOL: ${emp.molId || emp.employeeMol}`
                        : ""}
                      {emp.routingCode || emp.agentRoutingCode
                        ? ` • Routing: ${emp.routingCode || emp.agentRoutingCode}`
                        : ""}
                      {(emp.amount ?? emp.totalSalaryOfEmployee) !== undefined &&
                        ` • Amount: ${emp.amount ?? emp.totalSalaryOfEmployee}`}
                    </div>
                    {emp.reason && (
                      <div className="text-amber-700 mt-0.5">
                        Reason: {emp.reason}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
        </>
      )}
    </div>
  );
};

export default WpsReconciliation;
