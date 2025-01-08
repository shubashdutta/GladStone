import { getValue } from "../../../utils/object";
interface Props {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onView: (_id: string) => unknown;
}
const LeaveHistoryTable: React.FC<Props> = ({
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
            <td className="p-5">{getValue(item, "leaveType.EMPLOYEENAME")}</td>
            <td className="text-sm text-start p-5">
              {getValue(item, "duration")}
            </td>
            <td className="p-5">{getValue(item, "leaveType.STARTDATE")}</td>
            <td className="p-5">{getValue(item, "leaveType.enddate")}</td>

            {/* <td className="text-sm text-start p-5">
              {getValue(item, "isPaidLeave") ? "Yes" : "No"}
            </td> */}

            <td className="text-sm text-start p-5">
              {getValue(item, "leaveType.type")}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "reson")}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "substitute.name")}
            </td>
            <td className="text-sm text-start p-5">
              {getValue(item, "status")}
            </td>
          </tr>
        ))}
    </>
  );
};
export default LeaveHistoryTable;
