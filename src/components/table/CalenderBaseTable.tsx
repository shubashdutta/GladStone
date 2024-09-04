import { GoTriangleDown, GoTriangleUp } from "react-icons/go";
/* import CommonFilter from "../filter/CommonFilter";
 */
/* import TablePagination from "./TablePagination"; */

interface CalendarBaseTableProps {
  tableHeaders: TableHeader[];
  tableData: JSX.Element;
  /* onAddBtnClick:()=>void; */
  showAction?: boolean;
  showCheckBox?: boolean;
  showOrder?: boolean;
  showButton?: boolean;
  button?: string;
 showRadioButton?:boolean;
  checkedBoxes: string[];
  masterChecked: boolean;
  handleChange?: (e: any) => void;
}
export interface TableHeader {
  title: string;
}

const CalendarBaseTable: React.FC<CalendarBaseTableProps> = ({
  tableHeaders,
  tableData,
  showCheckBox,
  showAction=true,
  showOrder,
  masterChecked,
  handleChange,
 /*  showButton,
  button,
  showRadioButton,
  onAddBtnClick, */
}) => {
  return (
    <div className="bg-tableColor  rounded-b-xl">
    {/*   <CommonFilter
        addBtnText={button}
        searchPlaceHolder="Search package"
        showRadioButton={showRadioButton}
        onAddBtnClick={onAddBtnClick}
        showButton={showButton}        
      />
 */}
      {/* Here comes the data */}
      <div className="overflow-hidden ">
        <div className="overflow-x-auto h-[60vh]  ">
        <table className="  md:w-full  min-w-max">
          <thead className="">
            
            <tr className="">
              {showCheckBox && (
                <th className=" px-5">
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
                <th className="flex items-center justify-start  px-5">
                  <div className="">
                    <GoTriangleUp className="text-sm font-semibold " />
                    <GoTriangleDown className="text-sm font-semibold -mt-2" />
                  </div>
                </th>
              )}
              {tableHeaders.map((item, index) => (
                <th key={index} className="text-xs font-semibold text-start px-5 ">
                  {item.title}
                </th>
              ))}
              {showAction && (
                <th scope="col" className="text-xs font-semibold text-start px-5">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="">{tableData}</tbody>
        </table>
        </div>
      </div>
      {/* <TablePagination /> */}
    </div>
  );
};

export default CalendarBaseTable;
