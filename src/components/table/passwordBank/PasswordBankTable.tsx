import { FaEye, FaRegEdit } from "react-icons/fa";

interface PasswordProps {
  data: { id: string; title: string; username: string; password: string }[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
  onDelete?: (id: string) => unknown;
  onEdit: (id: string) => unknown;
  onView: (id: string) => unknown;
}

const PasswordBankTable: React.FC<PasswordProps> = ({
  data,
  showAction = true,
  showCheckBox = true,
  handleChange,
  onEdit,
  onView,
  checkedBoxes,
}) => {
  console.log({ data: data });
  return (
    <>
      {data &&
        data.map((item) => (
          <tr key={item.id} className="bg-[#f7f9fd] odd:bg-white">
            {showCheckBox && (
              <td className="px-2 text-center p-5">
                <input
                  type="checkbox"
                  id={item.id}
                  className="text-blue-600 transition duration-150 ease-in-out"
                  onClick={handleChange}
                  checked={checkedBoxes.includes(item.id)}
                />
              </td>
            )}

            <td className="text-start text-sm font-medium p-5">{item.title}</td>
            <td className="text-start text-sm font-medium p-5">
              {item.username}
            </td>
            <td className="text-start text-sm font-medium p-5">
              {item.password}
            </td>

            {showAction && (
              <td className="w-full h-full flex justify-start items-center p-6 hover:cursor-pointer">
                <div className="flex">
                  <button
                    type="button"
                    className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      onView(item.id);
                    }}
                  >
                    <FaEye className="text-primary" />
                  </button>

                  <button
                    type="button"
                    className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(item.id);
                    }}
                  >
                    <FaRegEdit className="text-primary" />
                  </button>

                  {/* You can uncomment this if you want to include the delete button */}
                  {/* <button
                    type="button"
                    className="dark:hover:bg-gray-700 hover:bg-gray-200 w-7 h-7 flex items-center justify-center rounded-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete?.(item.id);
                    }}
                  >
                    <RiDeleteBin6Line className="text-error" />
                  </button> */}
                </div>
              </td>
            )}
          </tr>
        ))}
    </>
  );
};

export default PasswordBankTable;
