import { FaEye, FaRegEdit } from "react-icons/fa";
// import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../../utils/object";
import { formatDate } from "../../../../utils/date";
import PermissionWrapper from "../../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../../config/permissions.config";
import { RiDeleteBin6Line } from "react-icons/ri";

interface ExpensesProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete?: (id: string) => unknown;
  onEdit: (id: string) => unknown;
  onView: (id: string) => unknown;
}

const ExpensesTable: React.FC<ExpensesProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  onDelete,
  onEdit,
  onView,
  checkedBoxes,
}) => {
  console.log("🚀 ~ ExpensesTable ~ data:", data);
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
              {item?.items?.map((cat: any) => (
                <>{getValue(cat, "category")}</>
              ))}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {item?.items?.map((cat: any) => (
                <>{getValue(cat, "description")}</>
              ))}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {getValue(item, "vendor.name")}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {getValue(item, "invoice")}
            </td>
            <td className="text-sm text-start p-5">
              {formatDate(getValue(item, "expenseDate"))}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "totalAmount")}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "vatAmount")}
            </td>
            <td className="text-sm text-start p-5">
              {Number(getValue(item, "totalAmount")) +
                Number(getValue(item, "vatAmount"))}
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
                        onEdit(getValue(item, "_id"));
                      }}
                    >
                      <FaRegEdit className="text-primary" />
                    </button>
                  </PermissionWrapper>

                  <button
                    type="button"
                    data-modal-toggle="delete-user-modal"
                    className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete && onDelete(getValue(item, "_id"));
                    }}
                  >
                    <RiDeleteBin6Line className="text-error" />
                  </button>
                </div>
              </td>
            )}
          </tr>
        ))}
    </>
  );
};

export default ExpensesTable;
