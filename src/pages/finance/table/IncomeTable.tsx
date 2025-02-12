import { FaEye, FaDownload } from "react-icons/fa";
// import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../utils/object";
import { formatDate } from "../../../utils/date";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";
import { IIncomesResult } from "../../../interface/finance/income.interface";
import { FiRefreshCw } from "react-icons/fi";

interface ManageLeaveProps {
  data: IIncomesResult[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete?: (id: string) => unknown;
  onDownLoad: (id: string) => unknown;
  onView: (id: string) => unknown;
  onStatusClick: (id: string) => unknown;
}

const IncomeTable: React.FC<ManageLeaveProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  // onDelete,
  onDownLoad,
  onView,
  checkedBoxes,
  onStatusClick,
}) => {
  return (
    <>
      {data &&
        data.map((item, index) => (
          <tr key={item?._id} className="bg-[#f7f9fd] odd:bg-white  ">
            {showCheckBox && (
              <td className=" px-2 text-center p-5">
                <input
                  type="checkbox"
                  id={item._id}
                  className=" text-blue-600 transition duration-150 ease-in-out"
                  onClick={handleChange}
                  checked={checkedBoxes.includes(item._id)}
                />
              </td>
            )}
            <td className="text-start text-sm p-5">{index + 1}</td>
            <td className="text-start text-sm font-medium p-5">
              {item?.client?.name}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {item?.description}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {item?.invoiceId}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {formatDate(getValue(item, "dueDate"))}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {item?.amount}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {item?.monthlyPayAmount}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {item?.vatAmount}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {item?.totalAmount}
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
                  <button
                    type="button"
                    data-modal-toggle="edit-user-modal"
                    className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      onView(getValue(item, "_id"));
                    }}
                  >
                    <FaEye className="text-primary" />
                  </button>

                  <PermissionWrapper
                    permissions={[
                      PERMISSION.MANAGE_FINANCE,
                      PERMISSION.UPDATE_FINANCE,
                    ]}
                  >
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
                </div>
              </td>
            )}
          </tr>
        ))}
    </>
  );
};

export default IncomeTable;
