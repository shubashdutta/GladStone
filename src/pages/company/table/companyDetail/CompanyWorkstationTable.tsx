import { ICompanyBranchList } from "../../../../interface/company/compnayDetails.interface";

interface WorkstationProps {
  data: ICompanyBranchList[];
  showCheckBox?: boolean;
  showAction?: boolean;
  handleChange?: (e: any) => void;
  checkedBoxes: string[];
  masterChecked: boolean;
}
const CompanyWorkstationTable: React.FC<WorkstationProps> = ({
  data,
  showCheckBox = true,
  handleChange,

  checkedBoxes,
}) => {
  return (
    <>
      {Array.isArray(data) &&
        data?.map((item: ICompanyBranchList, index: number) => (
          <tr key={index} className="bg-[#F7F9FD] odd:bg-white  ">
            {showCheckBox && (
              <td className=" px-2 text-center p-5">
                <input
                  type="checkbox"
                  id={item?._id}
                  className=" text-blue-600 transition duration-150 ease-in-out"
                  onClick={handleChange}
                  checked={checkedBoxes.includes(item?._id)}
                />
              </td>
            )}
            <td className="text-sm text-start p-5">{index + 1}</td>

            <td className="text-sm text-start p-5">{item?.branchName}</td>
            <td className="text-sm text-start p-5">{item?.area}</td>
            <td className="text-sm text-start p-5">{item?.taxNumber}</td>
          </tr>
        ))}
    </>
  );
};
export default CompanyWorkstationTable;
