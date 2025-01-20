import { FaEye, FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../utils/object";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";
interface CompanyProps {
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
const CompanyTable: React.FC<CompanyProps> = ({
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
            <td className="p-5">
              <div
                className="flex justify-start items-center gap-2  cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onView(getValue(item, "_id"));
                }}
              >
                <img
                  src={getValue(item, "logo")}
                  alt=""
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <div className="text-sm">{getValue(item, "companyName")}</div>
                  <div className="text-sm">
                    {getValue(item, "companyEmail")}
                  </div>
                </div>
              </div>
            </td>
            <div className="text-sm text-start px-6">
              {getValue(item, "type")}
            </div>

            <td className="text-sm text-start p-5">
              {getValue(item, "area") + " " + getValue(item, "state")}
            </td>

            <td className="text-sm text-start p-5">
              {getValue(item, "taxNumber")}
            </td>

            <td className="text-sm text-start p-5">
              {getValue(item, "companyPhoneNumber")}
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
                      PERMISSION.MANAGE_COMPANY,
                      PERMISSION.CREATE_COMPANY,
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
                      PERMISSION.MANAGE_COMPANY,
                      PERMISSION.DELETE_COMPANY,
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
export default CompanyTable;
