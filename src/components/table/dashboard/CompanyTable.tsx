import { FaEye, FaRegEdit } from "react-icons/fa";

import { RiDeleteBin6Line } from "react-icons/ri";
import { getValue } from "../../../utils/object";

interface EmployeesProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete: (id: string) => unknown;
  onEdit: (id: string) => unknown;
  onView: (id: string) => unknown;
}

const CompanyTable: React.FC<EmployeesProps> = ({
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
        data.map((item) => (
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
  
            <td className=" p-5">
              <div className="flex justify-start item-center gap-2 ">
                <img src={item.image} alt="" className="w-8 h-8" />
                <div className="flex flex-col">
                  <span className="font-medium text-sm">{item.name}</span>
                  <span className="text-start text-xs">{item.email}</span>
                </div>
              </div>
            </td>
            <td className="text-sm text-start p-5">{item.address}</td>
            <td className="text-start p-5">
              <span className=" ] text-sm">{item.taxno}</span>
            </td>
            <td className="text-sm text-start p-5">{item.employees}</td>
            <td className="text-sm text-start p-5">{item.contactno}</td>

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
                      onEdit(getValue(item, "id"));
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

export default CompanyTable;
