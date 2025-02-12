import React from "react";
import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
interface BaseTableProps {
  tableHeaders: TableHeader[];
  tableData: JSX.Element;
  showAction?: boolean;
  showCheckBox?: boolean;
  showOrder?: boolean;
  showButton?: boolean;
  button?: string;
  showRadioButton?: boolean;
  checkedBoxes: string[];
  masterChecked: boolean;
  setMasterChecked: any;
  setCheckedBoxes: any;
  tableCheckedData: any[];
}
export interface TableHeader {
  title: string;
}

const BaseTable: React.FC<BaseTableProps> = ({
  tableHeaders,
  tableData,
  showCheckBox,
  showAction = true,
  showOrder,
  setCheckedBoxes,
  setMasterChecked,
  masterChecked,
  checkedBoxes,
  tableCheckedData,
}) => {
  const handleChange = (e: any) => {
    const { id, checked } = e.target;
    if (id === "master") {
      setMasterChecked(checked);
      if (checked) {
        const allCheckboxIds = tableCheckedData.map((data: any) =>
          data.workStationDetails ? data.workStationDetails._id : data._id
        );
        setCheckedBoxes(allCheckboxIds);
      } else {
        setCheckedBoxes([]);
      }
    } else {
      const updatedCheckedBoxes = checked
        ? [...checkedBoxes, id]
        : checkedBoxes.filter((boxId) => boxId !== id);

      setCheckedBoxes(updatedCheckedBoxes);

      const allChecked = tableCheckedData.every((data: any) =>
        updatedCheckedBoxes.includes(data._id)
      );
      setMasterChecked(allChecked);
    }
  };
  return (
    <div className="bg-tableColor  rounded-b-xl">
      {/* Here comes the data */}
      <div className="overflow-hidden ">
        <div
          className="overflow-x-auto h-auto max-h-[60vh]  "
          style={{ scrollbarWidth: "thin" }}
        >
          <table className="  w-full  min-w-max">
            <thead className="">
              <tr className="">
                {showCheckBox && (
                  <th className="">
                    <input
                      type="checkbox"
                      id="master"
                      checked={masterChecked ? true : false}
                      onChange={handleChange}
                      className=" text-blue-600 transition duration-150 ease-in-out"
                    />
                  </th>
                )}
                {showOrder && (
                  <th className="flex items-center justify-start px-5 ">
                    <div className="">
                      <GoTriangleUp className="text-base font-semibold " />
                      <GoTriangleDown className="text-base font-semibold -mt-2" />
                    </div>
                  </th>
                )}
                {tableHeaders.map((item, index) => (
                  <th
                    key={index}
                    className="text-xs font-semibold text-start  px-5"
                  >
                    {item.title}
                  </th>
                ))}
                {showAction && (
                  <th
                    scope="col"
                    className="text-xs font-semibold text-start px-5"
                  >
                    Actions
                  </th>
                )}
              </tr>
            </thead>

            <tbody>{React.cloneElement(tableData, { handleChange })}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BaseTable;
