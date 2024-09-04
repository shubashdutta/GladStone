import { FaEye } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../utils/object";
import { LuRefreshCcw } from "react-icons/lu";

interface EmployeesProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete: (id: string) => unknown;
  onDownload: (id: string) => unknown;
  onView: (id: string) => unknown;
}

const VisaProcessTable: React.FC<EmployeesProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  onDelete,
  onDownload,
  onView,
  checkedBoxes,
}) => {
  return (
    <>
      {data &&
        data.map((item, index) => (
          <tr key={item?.id} className="bg-[#f7f9fd] odd:bg-white  ">
            {showCheckBox && (
              <td className=" px-2 text-center p-5">
                <input
                  type="checkbox"
                  id={item.id}
                  className=" text-blue-600 transition duration-150 ease-in-out"
                  onClick={handleChange}
                  checked={checkedBoxes.includes(item.id)}
                />
              </td>
            )}

            <td className="text-start text-sm p-5">{index + 1}</td>
            <td className="text-start text-sm font-medium p-5">{item.name}</td>
            <td className="text-start text-sm p-5">{item.employeeid}</td>
            <td className="text-sm text-start p-5">{item.appliedby}</td>
            <td className="text-sm text-start p-5">{item.applieddate}</td>
            <td className="text-sm text-start p-5">{item.priority}</td>
            <td className="text-xs text-start p-5 text-primary">
              {item.notes}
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
                      onView(getValue(item, "id"));
                    }}
                  >
                    <FaEye className="text-primary" />
                  </button>
                  <button
                    type="button"
                    data-modal-toggle="delete-user-modal"
                    className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDownload(getValue(item, "id"));
                    }}
                  >
                    <MdOutlineFileDownload className="text-primary" />
                  </button>
                  <button
                    type="button"
                    data-modal-toggle="delete-user-modal"
                    className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      
                    }}
                  >
                    <LuRefreshCcw  className="text-primary"/>
                  </button>
                  <button
                    type="button"
                    data-modal-toggle="delete-user-modal"
                    className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(getValue(item, "id"));
                    }}
                  >
                    <RiDeleteBin6Line className="text-error" />
                  </button>
                </div>
              </td>
            )}
          </tr>
        ))}
    </>
  );
};

export default VisaProcessTable;
