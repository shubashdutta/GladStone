import { useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { CgClose } from "react-icons/cg";
import { FiRefreshCw } from "react-icons/fi";
import { useWpsReconciliation } from "../../../hooks/payroll/wpsReconciliation.hook";
import {
  IWpsReconciliationExceptionItem,
  IWpsReconciliationPayrollItem,
} from "../../../interface/payroll/wps.interface";

interface WpsReconciliationModalProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  company?: string;
}

type ActiveTab = "pending" | "failed" | "exceptions" | "employeesToAdd";

const formatPeriod = (
  period?:
    | { from?: string; to?: string; salaryMonth?: string; label?: string }
    | string
) => {
  if (!period) return "—";
  if (typeof period === "string") return period;
  if (period.label) return period.label;
  if (period.from && period.to) return `${period.from} → ${period.to}`;
  return period.salaryMonth || "—";
};

const WpsReconciliationModal: React.FC<WpsReconciliationModalProps> = ({
  isOpen,
  setIsOpen,
  company,
}) => {
  const [date, setDate] = useState<string>(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [activeTab, setActiveTab] = useState<ActiveTab>("pending");

  const { data, isLoading, isError, error, refetch, isFetching } =
    useWpsReconciliation({
      date,
      company,
      enabled: isOpen,
    });

  const reconciliation = data?.reconciliation;
  const pendingPayrolls = reconciliation?.pendingPayrolls ?? [];
  const failedPayrolls = reconciliation?.failedPayrolls ?? [];
  const exceptions = reconciliation?.exceptions ?? [];
  const employeesToAdd = reconciliation?.employeesToAdd ?? [];

  const renderPayrollRows = (items: IWpsReconciliationPayrollItem[]) => {
    if (items.length === 0) {
      return (
        <p className="text-xs text-gray-500 py-4 text-center">
          No records found.
        </p>
      );
    }
    return (
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-gray-600 uppercase">
            <tr>
              <th className="px-3 py-2">Employee</th>
              <th className="px-3 py-2">MOL ID</th>
              <th className="px-3 py-2">Amount</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((item, idx) => (
              <tr key={item._id || idx} className="bg-white">
                <td className="px-3 py-2 font-medium text-gray-800">
                  {item.employee?.name || item.employeeName || "—"}
                </td>
                <td className="px-3 py-2 text-gray-600">
                  {item.employee?.employeeMol || item.employeeMol || "—"}
                </td>
                <td className="px-3 py-2 text-gray-800">
                  {item.netSalary ?? item.amount ?? "—"}
                </td>
                <td className="px-3 py-2 capitalize text-gray-700">
                  {item.wpsStatus || item.paymentMethod || "—"}
                </td>
                <td className="px-3 py-2 text-gray-500">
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
        <p className="text-xs text-gray-500 py-4 text-center">
          No exceptions found.
        </p>
      );
    }
    return (
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-gray-600 uppercase">
            <tr>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2">Employee</th>
              <th className="px-3 py-2">MOL ID</th>
              <th className="px-3 py-2">Bank / Payroll</th>
              <th className="px-3 py-2">Reason</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((item, idx) => (
              <tr key={item._id || idx} className="bg-white">
                <td className="px-3 py-2">
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-medium">
                    {item.type || "exception"}
                  </span>
                </td>
                <td className="px-3 py-2 font-medium text-gray-800">
                  {item.employeeName || item.name || "—"}
                </td>
                <td className="px-3 py-2 text-gray-600">
                  {item.employeeMol || item.molId || "—"}
                </td>
                <td className="px-3 py-2 text-gray-800">
                  {item.bankAmount ?? item.amount ?? "—"} /{" "}
                  {item.payrollAmount ?? "—"}
                </td>
                <td className="px-3 py-2 text-gray-600">
                  {item.reason || item.remarks || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <>
      {isOpen && (
        <Dialog
          open={isOpen}
          as="div"
          className="relative z-50 focus:outline-none"
          onClose={() => setIsOpen(false)}
        >
          <div className="fixed inset-0 flex justify-center bg-black/40 backdrop-blur-sm w-full overflow-y-auto">
            <div className="flex justify-center items-center p-4 w-full min-h-full">
              <DialogPanel className="w-full max-w-4xl rounded-xl bg-white p-6 shadow-xl">
                <DialogTitle className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <div>
                    <h2 className="font-semibold text-lg text-gray-900">
                      WPS Reconciliation
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Period: {formatPeriod(reconciliation?.period)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                  >
                    <CgClose className="text-xl" />
                  </button>
                </DialogTitle>

                <div className="mt-4 space-y-4">
                  <div className="flex flex-wrap items-end gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Payroll Date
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
                      className="px-3 py-2 rounded-lg border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <FiRefreshCw
                        className={isFetching ? "animate-spin" : ""}
                      />
                      Refresh
                    </button>
                  </div>

                  {isLoading ? (
                    <div className="py-10 text-center text-sm text-gray-500">
                      Loading reconciliation data...
                    </div>
                  ) : isError ? (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                      {error instanceof Error
                        ? error.message
                        : "Failed to load WPS reconciliation."}
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <div className="text-xs text-gray-500">WPS Summary</div>
                          <div className="text-base font-semibold text-gray-900 mt-1">
                            {reconciliation?.wps?.amount ?? 0} (
                            {reconciliation?.wps?.count ?? 0})
                          </div>
                          <div className="text-xs text-gray-600 mt-1 space-y-0.5">
                            <div>
                              Paid: {reconciliation?.wps?.paid?.count ?? 0} (
                              {reconciliation?.wps?.paid?.amount ?? 0})
                            </div>
                            <div>
                              Pending: {reconciliation?.wps?.pending?.count ?? 0}{" "}
                              ({reconciliation?.wps?.pending?.amount ?? 0})
                            </div>
                            <div>
                              Failed: {reconciliation?.wps?.failed?.count ?? 0} (
                              {reconciliation?.wps?.failed?.amount ?? 0})
                            </div>
                          </div>
                        </div>

                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <div className="text-xs text-gray-500">
                            Cash Summary
                          </div>
                          <div className="text-base font-semibold text-gray-900 mt-1">
                            {reconciliation?.cash?.amount ?? 0}
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            Count: {reconciliation?.cash?.count ?? 0}
                          </div>
                        </div>

                        <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                          <div className="text-xs text-gray-500">Bank Rows</div>
                          <div className="text-base font-semibold text-gray-900 mt-1">
                            Total: {reconciliation?.bankRows?.total ?? 0}
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            Matched: {reconciliation?.bankRows?.matched ?? 0} •
                            Unmatched:{" "}
                            {reconciliation?.bankRows?.unmatched ?? 0}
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
                          ] as const
                        ).map((tab) => (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => setActiveTab(tab.key)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                              activeTab === tab.key
                                ? "bg-primary text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <div className="max-h-72 overflow-y-auto">
                        {activeTab === "pending" &&
                          renderPayrollRows(pendingPayrolls)}
                        {activeTab === "failed" &&
                          renderPayrollRows(failedPayrolls)}
                        {activeTab === "exceptions" &&
                          renderExceptions(exceptions)}
                        {activeTab === "employeesToAdd" &&
                          (employeesToAdd.length === 0 ? (
                            <p className="text-xs text-gray-500 py-4 text-center">
                              No unmatched employees to add.
                            </p>
                          ) : (
                            <div className="space-y-1.5">
                              {employeesToAdd.map((emp, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900"
                                >
                                  <div className="font-medium">
                                    {emp.name || emp.employeeName || "Unknown"}
                                    {emp.molId || emp.employeeMol
                                      ? ` • MOL: ${emp.molId || emp.employeeMol}`
                                      : ""}
                                    {emp.routingCode || emp.agentRoutingCode
                                      ? ` • Routing: ${
                                          emp.routingCode ||
                                          emp.agentRoutingCode
                                        }`
                                      : ""}
                                    {(emp.amount ?? emp.totalSalaryOfEmployee) !==
                                      undefined &&
                                      ` • Amount: ${
                                        emp.amount ?? emp.totalSalaryOfEmployee
                                      }`}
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
                      </div>
                    </>
                  )}
                </div>
              </DialogPanel>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
};

export default WpsReconciliationModal;
