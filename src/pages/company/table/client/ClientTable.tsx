import { FaEye, FaRegEdit } from "react-icons/fa";

import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../../utils/object";
import PermissionWrapper from "../../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../../config/permissions.config";
import PATH from "../../../../constants/path";
import { Link } from "react-router-dom";
import { IClientResult } from "../../../../interface/company/client.interface";

interface Props {
  data: IClientResult[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete?: (_id: string) => unknown;
  onEdit?: (_id: string) => unknown;
  onView?: (_id: string) => unknown;
}

const ClientTable: React.FC<Props> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  onDelete,
  onEdit,
  onView,
  checkedBoxes,
}) => {
  return (
    <>
      {data &&
        data?.map((item) => (
          <tr key={item?._id} className="bg-[#f7f9fd] odd:bg-white  ">
            {showCheckBox && (
              <td className="  text-center p-5">
                <input
                  type="checkbox"
                  id={item?._id}
                  className=" text-blue-600 transition duration-150 ease-in-out"
                  onClick={handleChange}
                  checked={checkedBoxes.includes(item?._id)}
                />
              </td>
            )}

            <td className="font-medium text-sm text-start p-5 ">
              {item?.clientName}
            </td>
            <Link to={`${PATH.clientEmployee}/${item._id}`}>
              <td className="text-sm text-start p-5">{item?.employeeCount}</td>
            </Link>

            <td className="text-sm text-start p-5">{item?.payRate}</td>

            <td className="text-sm text-start p-5">
              {getValue(item, "monthlySalary")}
              {item?.monthlySalary}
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
                      onView && onView(getValue(item, "_id"));
                    }}
                  >
                    <FaEye className="text-primary" />
                  </button>
                  <PermissionWrapper
                    permissions={[
                      PERMISSION.MANAGE_CLIENT,
                      PERMISSION.UPDATE_CLIENT,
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
                      PERMISSION.MANAGE_CLIENT,
                      PERMISSION.DELETE_CLIENT,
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

export default ClientTable;
