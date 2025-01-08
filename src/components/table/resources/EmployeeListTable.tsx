import { getValue } from "../../../utils/object";

interface WorkstationProps {
  data: any;
  showCheckBox?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
}
const EmployeeListTable: React.FC<WorkstationProps> = ({
  data,
  showCheckBox = true,
  handleChange,
  checkedBoxes,
}) => {
  // console.log({ dateworkstation: data });
  return (
    <>
      {data[0]?.employees?.map((item: any, index: number) => (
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

          <td className="text-sm text-start p-5">{getValue(item, "name")}</td>
          <td className="text-sm  p-5">{getValue(item, "contact")}</td>
          <td className="text-sm  p-5">{getValue(item, "email")}</td>
          <td className="text-sm  p-5">
            {getValue(item, "passport.idNumber")}
          </td>
          <td className="text-sm  p-5">
            {getValue(item, "emirateId.idNumber")}
          </td>
          <td className="text-sm  p-5">{getValue(item, "nationality")}</td>
          <td className="text-sm  p-5">{getValue(item, "gender")}</td>
        </tr>
      ))}
    </>
  );
};
export default EmployeeListTable;
