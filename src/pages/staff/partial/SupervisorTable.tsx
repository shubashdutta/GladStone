import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../utils/object";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";
import { ISupervisorResult } from "../../../interface/supervisor.interface";
import Loader from "../../../utils/loader/Loader";
interface RolesProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete: (_id: string) => unknown;
  onEdit: (_id: string) => unknown;
  onView: (_id: string) => unknown;
  isFetching?: boolean;
}
const SupervisorTable: React.FC<RolesProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  onDelete,
  onEdit,
  checkedBoxes,
  isFetching,
}) => {
  return (
    <>
      {isFetching ? (
        <Loader />
      ) : (
        <>
          {data?.map((item: ISupervisorResult, index) => (
            <tr key={item?._id} className="bg-[#F7F9FD] odd:bg-white  ">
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

              <td className="text-sm text-start p-5">
                {getValue(item, "name")}
              </td>
              <td className="text-sm text-start p-5">
                {getValue(item, "email")}
              </td>
              <td className="text-sm text-start p-5">{item?.client?.name}</td>
              <td className="text-sm text-start p-5">
                {item?.workStation?.name}
              </td>

              {/*   <td className="text-sm text-start p-5   w-[300px]">{item.description}</td> */}
              {showAction && (
                <td className="w-full h-full flex justify-start items-center p-6 hover:cursor-pointer">
                  <div className="flex ">
                    <PermissionWrapper
                      permissions={[
                        PERMISSION.MANAGE_STAFF,
                        PERMISSION.UPDATE_STAFF,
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
                        PERMISSION.MANAGE_STAFF,
                        PERMISSION.DELETE_STAFF,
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
      )}
    </>
  );
};
export default SupervisorTable;
