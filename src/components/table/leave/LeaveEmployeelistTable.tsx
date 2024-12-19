import { getValue } from "../../../utils/object";
import CircleChart from "../../chart/CircleChart";

interface Props {
  data: any[];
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
  const available = 5;
  const used = 3;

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
            <td className="p-5 text-sm">{getValue(item, "name")}</td>
            <td className="p-5">
              <CircleChart
                available={available}
                used={used}
                firstColor="#3b82f6"
                secondColor="#e5e7eb"
              />
            </td>
            <td className="text-sm text-start p-5">
              <CircleChart
                available={10}
                used={5}
                firstColor="#22c55e"
                secondColor="#e5e7eb"
              />
            </td>
            <td className="text-sm text-start p-5">
              <CircleChart
                available={8}
                used={5}
                firstColor="#ef4444"
                secondColor="#e5e7eb"
              />
            </td>
            <td className="text-sm text-start p-5">
              <CircleChart
                available={20}
                used={15}
                firstColor="#3b82f6"
                secondColor="#e5e7eb"
              />
            </td>
            <td className="p-5">{getValue(item, "reason")}</td>
          </tr>
        ))}
    </>
  );
};
export default LeaveEmployeelistTable;
