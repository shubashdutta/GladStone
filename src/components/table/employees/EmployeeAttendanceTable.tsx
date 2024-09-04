import { convertHoursToMinutes, formatDate } from "../../../utils/date";
import { getValue } from "../../../utils/object";
interface CompanyProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
}
const EmployeeAttendanceTable: React.FC<CompanyProps> = ({
  data,
  showCheckBox = true,
  handleChange,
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
            <td className="p-5">{getValue(item, "employee.name")}</td>
            <td className="text-sm text-start p-5">
              {getValue(item, "employee.workStation.name")}
            </td>

            <td className="text-sm text-start p-5">
              {getValue(item, "employee.job.title")}
            </td>
            <td className="text-sm text-start p-5">
              {formatDate(getValue(item, "checkIn"))}
            </td>
            <td className="text-sm text-start p-5">
              {formatDate(getValue(item, "checkOut"))}
            </td>
            <td className="text-sm text-start p-5">
              {convertHoursToMinutes(getValue(item, "totalHour"))}
            </td>
          </tr>
        ))}
    </>
  );
};
export default EmployeeAttendanceTable;
