import React from "react";
import { FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";

interface VendorBranchRow {
  _id: string;
  branchName?: string;
  branchEmail?: string;
  branchPhoneNumber?: string;
  contactPersonName?: string;
  contactPersonMobile?: string;
  state?: string;
  city?: string;
  street?: string;
  area?: string;
  vendor?: {
    _id?: string;
    companyName?: string;
  };
}

interface VendorBranchTableProps {
  data: VendorBranchRow[];
  showCheckBox?: boolean;
  checkedBoxes: string[];
  masterChecked: boolean;
  handleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onView: (id: string) => void;
  onToggleCheck?: (id: string) => void;
}

const VendorBranchTable: React.FC<VendorBranchTableProps> = ({
  data = [],
  showCheckBox = true,
  checkedBoxes = [],
  handleChange,
  onDelete,
  onEdit,
  onView,
  onToggleCheck,
}) => {
  if (!data.length) {
    return (
      <tr>
        <td
          colSpan={showCheckBox ? 7 : 6}
          className="px-4 py-8 text-center text-sm text-gray-500"
        >
          No vendor branches found.
        </td>
      </tr>
    );
  }

  return (
    <>
      {data.map((row) => {
        const address =
          [row.area, row.city, row.state].filter(Boolean).join(", ") || "—";

        return (
          <tr
            key={row._id}
            className="border-b border-gray-100 hover:bg-gray-50/70 text-sm text-gray-700"
          >
            {showCheckBox && (
              <td className="text-center p-5">
                <input
                  type="checkbox"
                  id={row._id}
                  className="text-blue-600 transition duration-150 ease-in-out rounded border-gray-300"
                  checked={checkedBoxes.includes(row._id)}
                  onChange={(e) => {
                    handleChange?.(e);
                    onToggleCheck?.(row._id);
                  }}
                />
              </td>
            )}
            <td className="px-4 py-3 font-medium text-gray-900">
              {row.branchName || "—"}
            </td>
            <td className="px-4 py-3">{row.vendor?.companyName || "—"}</td>
            <td className="px-4 py-3">
              <div>{row.contactPersonName || "—"}</div>
              {row.branchPhoneNumber && (
                <div className="text-xs text-gray-500">
                  {row.branchPhoneNumber}
                </div>
              )}
            </td>
            <td className="px-4 py-3">{row.branchEmail || "—"}</td>
            <td className="px-4 py-3">{address}</td>
            <td className="px-4 py-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onView(row._id)}
                  title="View"
                  className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-slate-700 hover:bg-slate-100"
                >
                  <FiEye className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onEdit(row._id);
                  }}
                  title="Edit"
                  className="rounded-lg border border-indigo-200 bg-indigo-50 p-2 text-indigo-700 hover:bg-indigo-100"
                >
                  <FiEdit2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onDelete(row._id);
                  }}
                  title="Delete"
                  className="rounded-lg border border-rose-200 bg-rose-50 p-2 text-rose-700 hover:bg-rose-100"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            </td>
          </tr>
        );
      })}
    </>
  );
};

export default VendorBranchTable;
