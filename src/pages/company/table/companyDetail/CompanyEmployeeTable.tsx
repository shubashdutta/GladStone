import { IEmployeesList } from "../../../../interface/company/compnayDetails.interface";
import { formatDate } from "../../../../utils/date";

interface EmployeeProps {
  data: IEmployeesList[];
  showCheckBox?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
}
const CompanyEmployeeTable: React.FC<EmployeeProps> = ({
  data,
  showCheckBox = true,
  handleChange,
  checkedBoxes,
}) => {
  return (
    <>
      {data &&
        data?.map((item: IEmployeesList, index: number) => (
          <tr key={index} className="bg-[#F7F9FD] odd:bg-white  \">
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

            <td className="text-sm text-start p-5">{item?.name}</td>
            <td className="text-sm text-start p-5">{item?.contact}</td>
            <td className="text-sm text-start p-5">Worker</td>

            <td className="text-sm text-start p-5">
              {item?.passport?.idNumber}
            </td>
            <td className="text-sm text-start p-5">
              {item?.emirateId?.idNumber}
            </td>
            <td className="text-sm text-start p-5">
              {item?.joiningDate
                ? formatDate(new Date(item.joiningDate), "YYYY-MM-DD")
                : ""}
            </td>

            <td className="text-sm text-start p-5">
              {item?.entryPermit?.idNumber}
            </td>
            {/* <td className="text-sm text-start p-5 max-w-md">
              {getValue(item, "workStation")}
            </td> */}
          </tr>
        ))}
    </>
  );
};
export default CompanyEmployeeTable;
