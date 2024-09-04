import {  FaRegEdit } from "react-icons/fa";

import { RiDeleteBin6Line } from "react-icons/ri";

interface RoleTableProps {
  data: any[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  /* onEdit: (id: string) => unknown;
    onDelete: (id: string) => unknown; */
}

const ShiftRequestList: React.FC<RoleTableProps> = ({
  data,
  showAction = true,
  showCheckBox = true,

  handleChange,
  checkedBoxes,
}) => {
  return (
    <>
      {data.map((item, index) => (
        <tr key={index} className="bg-[#f7f9fd] odd:bg-white h-[60px] ">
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
          <td className="text-sm text-start p-5">{item.currentshift}</td>
          <td className="text-sm text-start p-5">{item.desiredshift}</td>
          <td className="text-sm text-start p-5">{item.startdate}</td>
          <td className="text-sm text-start p-5">{item.workstation}</td>
          <td className="text-xs  text-start p-5"> <span className="px-2 py-1 bg-warning rounded-full">{item.status}</span></td>

         
         
          {showAction && (
            <td className="w-full h-full flex justify-start items-center p-5">
              <div className="flex space-x-2">
                <a href={`/employee/details/${item.id}`}>
                <FaRegEdit className="text-primary" />
                </a>
                
               
                <RiDeleteBin6Line className="text-error" />
              </div>
            </td>
          )}
        </tr>
      ))}
    </>
  );
};

export default ShiftRequestList;

