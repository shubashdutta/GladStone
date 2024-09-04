import { FaRegEdit } from "react-icons/fa";

import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../utils/object";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";

interface ManageLeaveProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete: (id: string) => unknown;
  onEdit: (id: string) => unknown;
  onView: (id: string) => unknown;
}

const ManageLeaveTable: React.FC<ManageLeaveProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  onDelete,
  onEdit,
  checkedBoxes,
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
              {getValue(item, "type")}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {getValue(item, "duration")}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "isPaidLeave") ? "Yes" : "No"}
            </td>

            {showAction && (
              <td className="w-full h-full flex justify-start items-center p-6 hover:cursor-pointer">
                <div className="flex ">
                  {/* <button
                    type="button"
                    data-modal-toggle="edit-user-modal"
                    className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      onView(getValue(item, "_id"));
                    }}
                  >
                    <FaEye className="text-primary" />
                  </button> */}

                  <PermissionWrapper
                    permissions={[
                      PERMISSION.MANAGE_LEAVE,
                      PERMISSION.UPDATE_LEAVE,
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
                      PERMISSION.MANAGE_LEAVE,
                      PERMISSION.DELETE_LEAVE,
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

export default ManageLeaveTable;
