import { RiDeleteBin6Line } from "react-icons/ri";
import { formatDate } from "../../../utils/date";
import { getValue } from "../../../utils/object";
import { PERMISSION } from "../../../config/permissions.config";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { useDeletePaidOff } from "../../../hooks/attendance/paidoff.hook";
interface CompanyProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
}
const EmployeePaidOffTable: React.FC<CompanyProps> = ({
  data,
  showCheckBox = true,
  handleChange,
  checkedBoxes,
  showAction = true,
}) => {
  const { mutateAsync: deleteAttendance } = useDeletePaidOff();
  const handleDelete = async (id: string) => {
    try {
      await deleteAttendance({ id: id });
    } catch (error) {}
  };
  return (
    <>
      {data &&
        data.map((item, index) => (
          <tr key={index} className="bg-[#F7F9FD] odd:bg-white  ">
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
            <td className="p-5 text-sm">{getValue(item, "employee.name")}</td>
            <td className="text-sm text-start p-5">
              {getValue(item, "workStation.name")}
            </td>

            <td className="text-sm text-start p-5">
              {formatDate(getValue(item, "startDate"))}
            </td>
            <td className="text-sm text-start p-5">
              {formatDate(getValue(item, "endDate"))}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "duration")}
            </td>
            {showAction && (
              <td className="w-full h-full flex justify-start items-center p-6 hover:cursor-pointer">
                <div className="flex gap-1 ">
                  <PermissionWrapper
                    permissions={[
                      PERMISSION.MANAGE_EMPLOYEE,
                      PERMISSION.UPDATE_EMPLOYEE,
                    ]}
                  >
                    <button
                      type="button"
                      data-modal-toggle="delete-user-modal"
                      className="text-lg text-white flex items-center justify-center rounded-md py-2 w-16"
                      onClick={() => {
                        handleDelete(item?._id);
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
export default EmployeePaidOffTable;
