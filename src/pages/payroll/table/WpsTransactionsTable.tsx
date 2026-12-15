import { useState } from "react";
import { FiRefreshCw } from "react-icons/fi";
import {
  useAcceptBankAmount,
  useWpsTransactions,
} from "../../../hooks/payroll/wpsTransactions.hook";
import { formatDate } from "../../../utils/date";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";

interface WpsTransactionsTableProps {
  company?: string;
  defaultDate?: string;
}

const WpsTransactionsTable: React.FC<WpsTransactionsTableProps> = ({
  company,
  defaultDate = "",
}) => {
  const [date, setDate] = useState<string>(defaultDate);
  const [matchStatus, setMatchStatus] = useState<string>("");
  const [bankStatus, setBankStatus] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [acceptingId, setAcceptingId] = useState<string | null>(null);
  const limit = 20;

  const { mutateAsync: acceptBankAmount, isPending: isAccepting } =
    useAcceptBankAmount();

  const handleAcceptBankAmount = async (id: string) => {
    if (!window.confirm("Accept the bank amount for this transaction?")) return;
    setAcceptingId(id);
    try {
      await acceptBankAmount({ id });
    } finally {
      setAcceptingId(null);
    }
  };

  const { data, isLoading, isError, error, refetch, isFetching } =
    useWpsTransactions({
      date: date || undefined,
      company: company || undefined,
      matchStatus: matchStatus || undefined,
      bankStatus: bankStatus || undefined,
      search: search || undefined,
      page,
      limit,
    });

  const items = Array.isArray(data?.transactions?.items)
    ? data.transactions.items
    : [];
  const total = data?.transactions?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3 bg-white p-4 rounded-xl border border-gray-200">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Match Status
          </label>
          <select
            value={matchStatus}
            onChange={(e) => {
              setMatchStatus(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 focus:border-primary focus:outline-none"
          >
            <option value="">All</option>
            <option value="matched">Matched</option>
            <option value="unmatched">Unmatched</option>
            <option value="amount_mismatch">Amount Mismatch</option>
            <option value="conflict">Conflict</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Bank Status
          </label>
          <select
            value={bankStatus}
            onChange={(e) => {
              setBankStatus(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 focus:border-primary focus:outline-none"
          >
            <option value="">All</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className="flex-1 min-w-[180px]">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Search
          </label>
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Name, MOL ID, IBAN, reference..."
            className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-900 focus:border-primary focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="px-3.5 py-2 rounded-lg border border-gray-300 text-xs font-medium text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 disabled:opacity-50"
        >
          <FiRefreshCw className={isFetching ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {isLoading ? (
        <div className="py-10 text-center text-sm text-gray-500 bg-white rounded-xl border border-gray-200">
          Loading WPS transactions...
        </div>
      ) : isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error instanceof Error
            ? error.message
            : "Failed to load WPS transactions."}
        </div>
      ) : items.length === 0 ? (
        <div className="py-10 text-center text-sm text-gray-500 bg-white rounded-xl border border-gray-200">
          No WPS transactions found.
        </div>
      ) : (
        <div className="overflow-x-auto border border-gray-200 rounded-xl bg-white">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-xs text-gray-600 uppercase">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">MOL Person ID</th>
                <th className="px-4 py-3">IBAN</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Bank Status</th>
                <th className="px-4 py-3">Bank Reference</th>
                <th className="px-4 py-3">Value Date</th>
                <th className="px-4 py-3">Match Status</th>
                <th className="px-4 py-3">Match Note</th>
                <th className="px-4 py-3">File Name</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map((item) => (
                <tr key={item._id} className="odd:bg-white even:bg-[#f7f9fd]">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {item.name || "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {item.molPersonId || "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {item.iban || "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-800 font-medium">
                    {item.amount ?? 0}
                  </td>
                  <td className="px-4 py-3 capitalize text-gray-700">
                    {item.bankStatus || "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {item.bankReference || "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                    {item.valueDate
                      ? formatDate(new Date(item.valueDate), "YYYY-MM-DD")
                      : "—"}
                  </td>
                  <td className="px-4 py-3 capitalize text-gray-700">
                    {item.matchStatus || "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {item.matchNote || "—"}
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {item.fileName || "—"}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {item.matchStatus === "amount_mismatch" && (
                      <PermissionWrapper
                        permissions={[
                          PERMISSION.MANAGE_PAYROLL,
                          PERMISSION.UPDATE_PAYROLL,
                        ]}
                      >
                        <button
                          type="button"
                          onClick={() => handleAcceptBankAmount(item._id)}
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
      )}

      {total > 0 && (
        <div className="flex items-center justify-between text-xs text-gray-600 px-1">
          <span>
            Total: {total} • Page {page} of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WpsTransactionsTable;
