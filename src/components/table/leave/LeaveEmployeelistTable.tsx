import {
  ILeaveEmployeeLeaveDetail,
  ILeaveEmployeeResult,
} from "../../../interface/leave/leaveEmployee.interface";
import CircleChart from "../../chart/CircleChart";

interface Props {
  data: ILeaveEmployeeResult[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete: (_id: string) => unknown;
  onEdit?: (_id: string) => unknown;
  onView: (_id: string) => unknown;
  onApprove: (_id: string, status: string) => unknown;
  onReject: (_id: string, status: string) => unknown;
}
const LeaveEmployeelistTable: React.FC<Props> = ({
  data,
  showCheckBox = true,
  handleChange,
  checkedBoxes,
}) => {
  return (
    <>
      {data &&
        data?.map((item: ILeaveEmployeeResult, index) => (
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
            <td className="p-5 text-sm">{item?.employeeDetails?.name}</td>
            {item?.leaveDetails?.map(
              (leaveDetail: ILeaveEmployeeLeaveDetail, index: number) => (
                <td key={index} className="p-5">
                  <CircleChart
                    available={leaveDetail?.leaveAvailable}
                    used={leaveDetail?.leaveUsed}
                    secondColor="#e5e7eb"
                  />
                </td>
              )
            )}
          </tr>
        ))}
    </>
  );
};
export default LeaveEmployeelistTable;
