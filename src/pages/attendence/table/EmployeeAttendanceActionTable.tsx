import { getValue } from "../../../utils/object";
import PermissionWrapper from "../../../layout/PermissionWrapper";
import { PERMISSION } from "../../../config/permissions.config";
import { formatDate } from "../../../utils/date";
import { usePresentEmployee } from "../../../hooks/attendance/attendance.hook";
import PopupAttendance from "../modal/PopupAttendance";
import { useState } from "react";
import { useCreatePaidOff } from "../../../hooks/attendance/paidoff.hook";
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
const EmployeeActionTable: React.FC<EmployeeProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  checkedBoxes,
}) => {
  const [open, setOpen] = useState(false);
  const { mutateAsync: presentEmp } = usePresentEmployee();
  const { mutateAsync: paidOff } = useCreatePaidOff();

  const [selectEmployee, setSelectEmployee] = useState<string>("");
  const selectedDays = formatDate(new Date(), "YYYY-MM-DD");

  const handlePresent = async (selectedEmpid: any) => {
    try {
      const selectedDay = new Date();
      const selectedDays = formatDate(selectedDay, "YYYY-MM-DD");
      // const currentTime = new Date().toLocaleTimeString("en-GB", {
      //   hour12: false,
      // });
      // const formatdate = `${selectedDays}T${currentTime}`;
      // This will print the formatted date to the console
      const res = {
        // checkIn: formatdate,
        date: selectedDays,
        employee: selectedEmpid,
      };
      await presentEmp(res);
      close();
    } catch (error) {
      console.error(error);
    }
  };
  const handlePaidOff = async (selectedEmpid: any) => {
    try {
      const selectedDay = new Date();
      const selectedDays = formatDate(selectedDay, "YYYY-MM-DD");
      // const currentTime = new Date().toLocaleTimeString("en-GB", {
      //   hour12: false,
      // });
      // const formatdate = `${selectedDays}T${currentTime}`;
      // This will print the formatted date to the console
      const res = {
        // checkIn: formatdate,
        startDate: selectedDays,
        endDate: selectedDays,
        employee: selectedEmpid,
      };
      await paidOff(res);
      close();
    } catch (error) {
      console.error(error);
    }
  };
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
              {getValue(item, "jobTitle")}
            </td>

            <td className="text-sm text-start p-5 max-w-md">
              {getValue(item, "workStation")}
            </td>

            {showAction && (
              <td className="w-full h-full flex justify-start items-center p-6 hover:cursor-pointer">
                <div className="flex gap-1 ">
                  <button
                    type="button"
                    data-modal-toggle="delete-user-modal"
                    className="bg-green-500 text-white text-xs flex items-center justify-center rounded-md py-2 w-16 "
                    onClick={() => {
                      handlePresent(item?._id);
                    }}
                  >
                    present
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
                      className="bg-red-500 text-xs text-white flex items-center justify-center rounded-md py-2 w-16"
                      onClick={() => {
                        setOpen(true), setSelectEmployee(item?._id);
                      }}
                    >
                      absent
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
                      className="bg-yellow-500 text-xs text-white flex items-center justify-center rounded-md py-2 w-16"
                      onClick={() => handlePaidOff(item?._id)}
                    >
                      off
                    </button>
                  </PermissionWrapper>
                </div>
              </td>
            )}
          </tr>
        ))}
      <PopupAttendance
        isOpen={open}
        setIsOpen={setOpen}
        selectedEmpid={selectEmployee}
        hidePresent={true}
        selectedDay={selectedDays}
      />
    </>
  );
};
export default EmployeeActionTable;
