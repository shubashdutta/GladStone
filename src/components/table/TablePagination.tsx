import { useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { EmployeesData } from "../../constants/TableData";
import Button from "../custom/Custombutton";
// import CustomInputSelect from "../custom/CustomInputSelect";

const TablePagination = () => {
  const Employeeslength = EmployeesData.data.length;
  const [stateDropDown] = useState(10);
  return (
    <>
      <div
        className={`px-8 flex items-center justify-between pb-2 bg-tableColor rounded-b-xl`}
      >
        <div>1-10 of {Employeeslength}</div>
        <div className="flex gap-5 text-center items-center">
          <div className="flex items-center whitespace-nowrap">
            Rows per page:{" "}
            {/* <CustomInputSelect
              name={""}
              placeHolder={stateDropDown}
              options={StateDropDownData}
              style=""
            /> */}
          </div>
          <div className="flex gap-5 text-center items-center">
            <Button
              title={""}
              component={<IoIosArrowBack />}
              styles="border border-[#bfc2c8] px-3 py-2 rounded-xl bg-white"
            />
            <span>1/{stateDropDown}</span>
            <Button
              title={""}
              component={<IoIosArrowForward />}
              styles="border border-[#bfc2c8] px-3 py-2 rounded-xl bg-white"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default TablePagination
