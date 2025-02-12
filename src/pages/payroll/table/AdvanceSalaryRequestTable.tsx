import { getValue } from "../../../utils/object";
import { formatDate } from "../../../utils/date";
interface Props {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete: (_id: string) => unknown;
  onEdit: (_id: string) => unknown;
  onView: (_id: string) => unknown;
  onApprove: (_id: string, status: number) => unknown;
  onReject: (_id: string, status: string) => unknown;
}
const AdvanceSalaryTable: React.FC<Props> = ({
  data,
  showCheckBox = true,
  handleChange,
  checkedBoxes,
  onApprove,
  onReject,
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
              {formatDate(getValue(item, "requestedDate"))}
            </td>

            <td className="p-5">{getValue(item, "requestedAmount")}</td>

            <td className="text-sm text-start p-5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onApprove(
                    getValue(item, "_id"),
                    getValue(item, "requestedAmount")
                  );
                }}
                className="px-4 py-2 rounded-md bg-green-500 text-white hover:bg-green-600 transition duration-300"
              >
                Approve
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onReject(getValue(item, "_id"), getValue(item, "status"));
                }}
                className="ml-4 px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition duration-300"
              >
                Reject
              </button>
            </td>

            {/* {showAction && (
              <td className="w-full h-full flex justify-start items-center p-6 hover:cursor-pointer">
                <div className="flex ">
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
                  <button
                    type="button"
                    data-modal-toggle="delete-user-modal"
                    className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      onView(getValue(item, "_id"));
                    }}
                  >
                    <FaEye className="text-error" />
                  </button>
                </div>
              </td>
            )} */}
          </tr>
        ))}
    </>
  );
};
export default AdvanceSalaryTable;
