import { FaRegEdit } from "react-icons/fa";

import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../utils/object";
import { formatDate, formatTime } from "../../../utils/date";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";
import { IShiftChangeRequestsResult } from "../../../interface/shift/shiftChangeRequest.interface";

interface ShiftsProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete: (_id: string) => unknown;
  onEdit: (_id: string) => unknown;
  onView: (_id: string) => unknown;
}

const ShiftChangeTable: React.FC<ShiftsProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  onDelete,
  onEdit,
  // onView,
  checkedBoxes,
}) => {
  return (
    <>
      {data &&
        data.map((item: IShiftChangeRequestsResult) => (
          <tr key={item?._id} className="bg-[#f7f9fd] odd:bg-white  ">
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
              {item?.employeeName}
            </td>
            <td className="text-sm text-start p-5">{item?.currentShift}</td>
            <td className="text-start p-5">
              <span className=" text-sm">{item?.desiredShift}</span>
            </td>
            <td className="text-sm text-start p-5">
              {item?.startDate ? formatDate(new Date(item.startDate)) : ""}
            </td>
            <td className="text-sm text-start p-5">{item?.workStation}</td>
            <td className="text-sm text-start p-5">{item?.status}</td>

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
                      PERMISSION.MANAGE_SHIFT,
                      PERMISSION.UPDATE_SHIFT,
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
                      PERMISSION.MANAGE_SHIFT,
                      PERMISSION.DELETE_SHIFT,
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

export default ShiftChangeTable;
