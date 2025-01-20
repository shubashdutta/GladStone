import { FaRegEdit } from "react-icons/fa";
import { getValue } from "../../../utils/object";
import { FaDownload, FaEye } from "react-icons/fa6";
import { FiRefreshCw } from "react-icons/fi";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";
import { formatDate } from "../../../utils/date";
// import { RiDeleteBin6Line } from "react-icons/ri";
interface ShiftsProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete: (_id: string) => unknown;
  onDownLoad: (data: any) => unknown;
  onEdit: (_id: string) => unknown;
  onView: (_id: string) => unknown;
  onStatusClick: (_id: string) => unknown;
}

const PayrollTable: React.FC<ShiftsProps> = ({
  data,
  showCheckBox = true,
  showAction = true,
  handleChange,
  onEdit,
  onStatusClick,
  // onDelete,
  onView,
  onDownLoad,
  checkedBoxes,
}) => {
  return (
    <>
      {data &&
        data.map((item, index) => (
          <tr key={item?.id} className="bg-[#f7f9fd] odd:bg-white  ">
            {showCheckBox && (
              <td className="  text-center p-5">
                <input
                  type="checkbox"
                  id={item._id}
                  className=" text-blue-600 transition duration-150 ease-in-out"
                  onClick={handleChange}
                  checked={checkedBoxes.includes(item._id)}
                />
              </td>
            )}

            <td className="text-sm text-start p-5">{index + 1}</td>

            <td className="font-medium text-sm text-start p-5 ">
              {getValue(item, "employee.name")}
            </td>
            <td className="font-medium text-sm text-start p-5 max-w-md ">
              {getValue(item, "workStation")}
            </td>
            <td className="font-medium text-sm text-start p-5 max-w-md ">
              {formatDate(getValue(item, "salaryMonth"), "YYYY-MM")}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {Number(getValue(item, "workingDays")) - 2}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {getValue(item, "overTimeAmount")}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {getValue(item, "basicSalary")}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {getValue(item, "allowance")}
            </td>
            <td className="font-medium text-red-400 text-sm text-start p-5  ">
              {getValue(item, "absenceDays")}{" "}
              <span className="text-xs">days</span>
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {getValue(item, "fine")}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {getValue(item, "advanceSalary").toFixed(2)}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {(
                getValue(item, "basicSalary") / getValue(item, "workingDays")
              ).toFixed(2)}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {getValue(item, "netSalary")?.toFixed(2)}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              <div className="px-3 py-1 rounded-full text-primary bg-status  flex items-center gap-2">
                {getValue(item, "status")}{" "}
                {getValue(item, "status") === "pending" ? (
                  <FiRefreshCw
                    onClick={(e) => {
                      e.stopPropagation();
                      onStatusClick(getValue(item, "_id"));
                    }}
                  />
                ) : null}
              </div>
            </td>

            {showAction && (
              <td className="w-full h-full flex justify-start items-center p-6 hover:cursor-pointer">
                <div className="flex ">
                  {getValue(item, "status") === "pending" ? (
                    <>
                      <PermissionWrapper
                        permissions={[
                          PERMISSION.MANAGE_PAYROLL,
                          PERMISSION.UPDATE_PAYROLL,
                        ]}
                      >
                        <button
                          type="button"
                          data-modal-toggle="delete-user-modal"
                          className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEdit(getValue(item, "_id"));
                          }}
                        >
                          <FaRegEdit className="text-primary" />
                        </button>
                      </PermissionWrapper>
                      {/* <button
                        type="button"
                        data-modal-toggle="delete-user-modal"
                        className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(getValue(item, "_id"));
                        }}
                      >
                        <RiDeleteBin6Line className="text-error" />
                      </button> */}
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        data-modal-toggle="delete-user-modal"
                        className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDownLoad(getValue(item, "invoiceLink"));
                        }}
                      >
                        <FaDownload className="text-primary" />
                      </button>

                      <button
                        type="button"
                        data-modal-toggle="delete-user-modal"
                        className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          onView(getValue(item, "_id"));
                        }}
                      >
                        <FaEye className="text-error" />
                      </button>
                    </>
                  )}
                </div>
              </td>
            )}
          </tr>
        ))}
    </>
  );
};

export default PayrollTable;
