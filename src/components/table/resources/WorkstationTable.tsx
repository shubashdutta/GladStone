import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../utils/object";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";
import { Link } from "react-router-dom";

interface WorkstationProps {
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
const WorkstationTable: React.FC<WorkstationProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  onDelete,
  onEdit,
  checkedBoxes,
}) => {
  console.log(data);
  return (
    <>
      {Array.isArray(data) &&
        data?.map((item, index) => (
          <tr key={item?.id} className="bg-[#F7F9FD] odd:bg-white  ">
            {showCheckBox && (
              <td className=" px-2 text-center p-5">
                <input
                  type="checkbox"
                  id={item?._id}
                  className=" text-blue-600 transition duration-150 ease-in-out"
                  onClick={handleChange}
                  checked={checkedBoxes.includes(item?._id)}
                />
              </td>
            )}
            <td className="text-sm text-start p-5">{index + 1}</td>
            <td>
              <Link to={`/workstationEmployee/${getValue(item, "_id")}`}>
                <td className="text-sm text-start p-5 max-w-lg">
                  {getValue(item, "name")}
                </td>
              </Link>
            </td>

            <Link to={`/workstationEmployee/${getValue(item, "_id")}`}>
              <td className="text-sm text-center p-5">
                {getValue(item, "employeeCount")}
              </td>
            </Link>

            <td className="text-sm text-start p-5 text-blue-500  max-w-lg">
              <a
                href={`${getValue(item, "location")}`}
                target="_blank"
                className=""
              >
                {getValue(item, "name")}
              </a>
            </td>
            <td className="text-sm text-start p-5  max-w-lg">
              {item?.latitude}
            </td>
            <td className="text-sm text-start p-5  max-w-lg">
              {getValue(item, "longitude")}
            </td>
            <td className="text-sm text-start p-5  max-w-lg">
              {getValue(item, "validRadius")}
            </td>

            {showAction && (
              <td className="w-full h-full flex justify-start items-center p-6 hover:cursor-pointer">
                <div className="flex ">
                  <PermissionWrapper
                    permissions={[
                      PERMISSION.MANAGE_WORK_STATION,
                      PERMISSION.UPDATE_WORK_STATION,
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
                      PERMISSION.MANAGE_WORK_STATION,
                      PERMISSION.UPDATE_WORK_STATION,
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
export default WorkstationTable;
