import { FaEye, FaRegEdit } from "react-icons/fa";

import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../utils/object";
import { formatDate } from "../../../utils/date";
import { LuRefreshCw } from "react-icons/lu";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";

interface MedicalInsuranceProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete: (_id: string) => unknown;
  onEdit: (_id: string) => unknown;
  onView: (_id: string) => unknown;
  onStatusClick: (_id: string) => unknown;
}

const MedicalInsuranceTable: React.FC<MedicalInsuranceProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  onDelete,
  onEdit,
  onView,
  onStatusClick,
  checkedBoxes,
}) => {
  return (
    <>
      {data &&
        data.map((item) => (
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

            <td className="font-medium text-sm text-start p-5 ">
              {getValue(item, "employee.name")}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "employee._id")}
            </td>
            <td className="text-start p-5">
              <span className=" text-sm">
                {getValue(item, "supervisor.name")}
              </span>
            </td>
            <td className="text-sm text-start p-5">
              {formatDate(
                getValue(item, "medicalInsuranceDetails.appliedDate")
              )}
            </td>

            <td className="text-sm text-start p-5">
              {getValue(item, "medicalInsuranceDetails.priority")}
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
                      PERMISSION.MANAGE_LEGAL_PROCESS,
                      PERMISSION.UPDATE_LEGAL_PROCESS,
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

                  <PermissionWrapper
                    permissions={[
                      PERMISSION.MANAGE_LEGAL_PROCESS,
                      PERMISSION.UPDATE_LEGAL_PROCESS,
                    ]}
                  >
                    <button
                      type="button"
                      data-modal-toggle="delete-user-modal"
                      className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        onStatusClick(getValue(item, "_id"));
                      }}
                    >
                      <LuRefreshCw className="text-primary" />
                    </button>
                  </PermissionWrapper>

                  <PermissionWrapper
                    permissions={[
                      PERMISSION.MANAGE_LEGAL_PROCESS,
                      PERMISSION.DELETE_LEGAL_PROCESS,
                    ]}
                  >
                    <button
                      type="button"
                      data-modal-toggle="delete-user-modal"
                      className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(getValue(item, "_id"));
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

export default MedicalInsuranceTable;
