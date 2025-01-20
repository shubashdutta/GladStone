import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../utils/object";
import { FaEye } from "react-icons/fa6";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";
import { formatDate } from "../../../utils/date";
interface EmployeeProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete?: (_id: string) => unknown;
  onEdit?: (_id: string) => unknown;
  onView?: (_id: string) => unknown;
}
const EmployeeTable: React.FC<EmployeeProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  onDelete,
  onEdit,
  checkedBoxes,
  onView,
}) => {
  return (
    <>
      {data &&
        data.map((item, index) => (
          <tr key={item?.id} className="bg-[#F7F9FD] odd:bg-white  ">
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
            <td className="text-sm text-start p-5">{index + 1}</td>

            <td className="text-sm text-start p-5">{getValue(item, "name")}</td>
            <td className="text-sm text-start p-5">
              {getValue(item, "contact")}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "jobTitle")}
            </td>
            <td className="text-sm text-start p-5">
              {formatDate(getValue(item, "joiningDate"), "yyyy-MM-DD")}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "passportId") ||
                getValue(item, "passport.idNumber")}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "entryPermitId") ||
                getValue(item, "entryPermit.idNumber")}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "emirateId") ||
                getValue(item, "emirateId.idNumber")}
            </td>
            {item?.workstation ? (
              <td className="text-sm text-start p-5 max-w-md">
                {getValue(item, "workStation")}
              </td>
            ) : null}

            {showAction && (
              <td className="w-full h-full flex justify-start items-center p-6 hover:cursor-pointer">
                <div className="flex ">
                  <button
                    type="button"
                    data-modal-toggle="delete-user-modal"
                    className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      onView && onView(getValue(item, "_id"));
                    }}
                  >
                    <FaEye className="text-primary" />
                  </button>

                  <PermissionWrapper
                    permissions={[
                      PERMISSION.MANAGE_EMPLOYEE,
                      PERMISSION.UPDATE_EMPLOYEE,
                    ]}
                  >
                    <button
                      type="button"
                      data-modal-toggle="delete-user-modal"
                      className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit && onEdit(getValue(item, "_id"));
                      }}
                    >
                      <FaRegEdit className="text-primary" />
                    </button>
                  </PermissionWrapper>

                  <PermissionWrapper
                    permissions={[
                      PERMISSION.MANAGE_EMPLOYEE,
                      PERMISSION.DELETE_EMPLOYEE,
                    ]}
                  >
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
                  </PermissionWrapper>
                </div>
              </td>
            )}
          </tr>
        ))}
    </>
  );
};
export default EmployeeTable;
