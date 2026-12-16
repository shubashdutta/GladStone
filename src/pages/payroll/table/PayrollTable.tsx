import { FaRegEdit } from "react-icons/fa";
import { getValue } from "../../../utils/object";
import { FaDownload, FaEye, FaFilePdf } from "react-icons/fa6";
import { FiRefreshCw } from "react-icons/fi";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";
import { IPayrollResult } from "../../../interface/payroll/payroll.interface";
import { useDownloadCashReceipt } from "../../../hooks/payroll/cashReceipt.hook";
// import { RiDeleteBin6Line } from "react-icons/ri";
import { format } from "date-fns";

interface ShiftsProps {
  data: IPayrollResult[];
  showCheckBox?: boolean;
  showAction?: boolean;
  showVendor?: boolean;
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
  showVendor = false,
  handleChange,
  onEdit,
  onStatusClick,
  // onDelete,
  onView,
  onDownLoad,
  checkedBoxes,
}) => {
  const {
    mutateAsync: downloadCashReceipt,
    isPending: isDownloadingReceipt,
    downloadingId,
  } = useDownloadCashReceipt();

  return (
    <>
      {data &&
        data.map((item, index) => (
          <tr key={index} className="bg-[#f7f9fd] odd:bg-white  ">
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
              {item?.employee?.name}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {item?.company?.name}
            </td>
            {showVendor && (
              <td className="font-medium text-sm text-start p-5 ">
                {item?.vendor?.companyName || "-"}
              </td>
            )}
            <td className="font-medium text-sm text-start p-5 ">
              {item?.client?.name}
            </td>
            <td className="font-medium text-sm text-start p-5 max-w-md ">
              {item?.workStation?.name}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {item?.workingDays}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {item?.workingHours}
            </td>
            <td className="font-medium text-sm text-start p-5 max-w-md ">
              N/A
            </td>
            <td className="font-medium text-sm text-start p-5 max-w-md ">
              {item?.dailyRate}
            </td>

            <td className="font-medium text-sm text-start p-5 max-w-md ">
              {format(new Date(item?.salaryMonth || ""), "dd-MM-yyyy")}
            </td>
            <td className="font-medium text-sm text-start p-5 max-w-md ">
              N/A
            </td>
            <td className="font-medium text-sm text-start p-5 max-w-md ">
              {item?.totalPresentDay}
            </td>

            <td className="font-medium text-sm text-start p-5 ">
              {item?.totalGrossSalary}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {item?.overTimeAmount}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {item?.basicSalary}
            </td>
            <td className="font-medium text-red-400 text-sm text-start p-5  ">
              {item?.leaveTaken}
              <span className="text-xs"> days</span>
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {item?.totalAllowanceAmount}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {item?.advanceSalaryAmount}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {item?.fine}
            </td>

            {/* <td className="font-medium text-sm text-start p-5 ">
              {item?.basicSalary} / {item?.workingDays}
            </td> */}

            <td className="font-medium text-sm text-start p-5 ">
              {item?.netSalary}
            </td>

            <td className="font-medium text-sm text-start p-5 ">
              {item?.dueSalary}
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              <button
                className="px-3 py-1 rounded-full text-primary bg-status  flex items-center gap-2 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onStatusClick(getValue(item, "_id"));
                }}
              >
                {getValue(item, "paymentMethod")}{" "}
                {getValue(item, "status") === "pending" ? (
                  <FiRefreshCw />
                ) : null}
              </button>
            </td>
            <td className="font-medium text-sm text-start p-5 ">
              {item?.generatedBy}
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

                      {String(getValue(item, "paymentMethod") || "").toLowerCase() ===
                        "cash" && (
                        <PermissionWrapper
                          permissions={[
                            PERMISSION.MANAGE_PAYROLL,
                            PERMISSION.VIEW_PAYROLL,
                          ]}
                        >
                          <button
                            type="button"
                            title="Download Cash Receipt"
                            disabled={
                              isDownloadingReceipt && downloadingId === item._id
                            }
                            className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full disabled:opacity-50"
                            onClick={(e) => {
                              e.stopPropagation();
                              downloadCashReceipt({
                                id: item._id,
                                fileName: `cash-receipt-${
                                  item?.employee?.name || item._id
                                }.pdf`,
                              });
                            }}
                          >
                            <FaFilePdf className="text-emerald-600" />
                          </button>
                        </PermissionWrapper>
                      )}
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
