import type { VendorPayment } from "@/service/venderPayment.service";
import { FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";
import PermissionWrapper from "@/layout/PermissionWrapper";
import { PERMISSION } from "@/config/permissions.config";

interface Props {
  data: VendorPayment[];
  checkedBoxes: string[];
  handleChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onView: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const formatDate = (value?: string) => {
  if (!value) return "—";
  const date = value.slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : value;
};

const VendorPaymentTable: React.FC<Props> = ({
  data,
  checkedBoxes,
  handleChange,
  onView,
  onEdit,
  onDelete,
}) => {
  if (!data.length) {
    return (
      <tr>
        <td colSpan={12} className="px-4 py-8 text-center text-sm text-gray-500">
          No vendor payments found.
        </td>
      </tr>
    );
  }

  return (
    <>
      {data.map((payment) => (
        <tr
          key={payment._id}
          className="border-b border-gray-100 hover:bg-gray-50/70 text-sm text-gray-700"
        >
          <td className="text-center p-5">
            <input
              type="checkbox"
              id={payment._id}
              checked={checkedBoxes.includes(payment._id)}
              onChange={handleChange}
              aria-label={`Select payment ${payment.reference || payment._id}`}
              className="text-blue-600 transition duration-150 ease-in-out rounded border-gray-300"
            />
          </td>
          <td className="px-4 py-3">{payment.vendor?.companyName || "—"}</td>
          <td className="px-4 py-3">{payment.vendorBranch?.branchName || "—"}</td>
          <td className="px-4 py-3">{formatDate(payment.salaryMonth)}</td>
          <td className="px-4 py-3">{payment.amount ?? "—"}</td>
          <td className="px-4 py-3">{payment.paymentMethod || "—"}</td>
          <td className="px-4 py-3">{formatDate(payment.paymentDate)}</td>
          <td className="px-4 py-3">{payment.reference || "—"}</td>
          <td className="px-4 py-3">{payment.status || "—"}</td>
          <td className="px-4 py-3">{payment.receivedByName || "—"}</td>
          <td className="px-4 py-3">{payment.remarks || "—"}</td>
          <td className="px-4 py-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                title="View"
                aria-label="View payment"
                onClick={(event) => {
                  event.stopPropagation();
                  onView(payment._id);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-slate-100"
              >
                <FiEye className="h-4 w-4" />
              </button>
              <PermissionWrapper permissions={[PERMISSION.MANAGE_VENDOR, PERMISSION.UPDATE_VENDOR]}>
                <button
                  type="button"
                  title="Edit"
                  aria-label="Edit payment"
                  onClick={(event) => {
                    event.stopPropagation();
                    onEdit(payment._id);
                  }}
                  className="rounded-lg border border-indigo-200 bg-indigo-50 p-2 text-indigo-700 hover:bg-indigo-100"
                >
                  <FiEdit2 className="h-4 w-4" />
                </button>
              </PermissionWrapper>
              <PermissionWrapper permissions={[PERMISSION.MANAGE_VENDOR, PERMISSION.DELETE_VENDOR]}>
                <button
                  type="button"
                  title="Delete"
                  aria-label="Delete payment"
                  onClick={(event) => {
                    event.stopPropagation();
                    onDelete(payment._id);
                  }}
                  className="rounded-lg border border-rose-200 bg-rose-50 p-2 text-rose-700 hover:bg-rose-100"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </PermissionWrapper>
            </div>
          </td>
        </tr>
      ))}
    </>
  );
};

export default VendorPaymentTable;
