import { FaRegEdit } from "react-icons/fa";
import { getValue } from "../../../utils/object";
// import { formatDate } from "../../../utils/date";
import { CiCirclePlus } from "react-icons/ci";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";

interface VisaProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete?: (_id: string) => unknown;
  onEdit: (_id: string) => unknown;
  onView?: (_id: string) => unknown;
  onStatusClick: (_id: string) => unknown;
}

const ManualSalaryTable: React.FC<VisaProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  // onDelete,
  onEdit,
  // onView,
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
              {getValue(item, "appliedFor")}
            </td>

            <td className="font-medium text-sm text-start p-5 ">
              {getValue(item, "appliedFor")}
            </td>

            {showAction && (
              <td className="w-full h-full flex  p-6 hover:cursor-pointer">
                <div className="flex justify-center items-center  ">
                  <PermissionWrapper
                    permissions={[
                      PERMISSION.MANAGE_LEGAL_PROCESS,
                      PERMISSION.UPDATE_LEGAL_PROCESS,
                    ]}
                  >
                    <button
                      type="button"
                      data-modal-toggle="delete-user-modal"
                      className="dark:hover:bg-gray-700 hover:bg-gray-200 h-7 w-7   flex items-center justify-center rounded-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        onStatusClick(getValue(item, "_id"));
                      }}
                    >
                      <CiCirclePlus className="text-primary " size={20} />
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
                        onEdit(getValue(item, "_id"));
                      }}
                    >
                      <FaRegEdit className="text-primary" />
                    </button>
                  </PermissionWrapper>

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

                  {/* <PermissionWrapper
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
                  </PermissionWrapper> */}
                </div>
              </td>
            )}
          </tr>
        ))}
    </>
  );
};

export default ManualSalaryTable;
