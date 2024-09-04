import Heading from "../../components/table/Heading";
import { useParams } from "react-router-dom";

import { getValue } from "../../utils/object";
import { formatDate } from "../../utils/date";
import { useGetSinglePayrollDetails } from "../../hooks/payroll/monthlyPayroll.hook";

const PayrollDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSinglePayrollDetails(id!);
  return (
    <>
      <div className="px-4 sm:px-8">
        <Heading heading={"Payroll Details"} />
        <div className="overflow-x-auto">
          <div className="flex flex-col md:flex-row gap-5 md:gap-10 w-full min-w-max">
            <div className="bg-detailCard p-7 w-full flex-1">
              <h4 className="text-base font-medium border-b border-primary w-fit pb-2 ">
                Payroll Information
              </h4>
              <div className="py-3 w-full flex-1">
                <table className="w-full whitespace-nowrap sm:whitespace-normal">
                  <tbody>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Employee Name:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "employee.name")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Work Station :
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "workStation")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Working Days :
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "workingDays")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Working Hours :
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "workingHours")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Extra Hours :
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "extraHours")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Basic Salary:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {formatDate(getValue(details, "basicSalary"))}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Allowance:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "allowance")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Absence Days:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "absenceDays")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Fine:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "fine")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Advance Salary:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "advanceSalary")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Net Salary:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "netSalary")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Over Time Amount:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "overTimeAmount")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Leave Used:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "leaveUsed")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Total Gross Salary:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "totalGrossSalary")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Total Deduction:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "totalDeduction")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Generated Date:
                      </th>
                      <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">
                        {formatDate(getValue(details, "generatedDate"))}
                      </td>
                    </tr>

                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Status:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "status")}
                      </td>
                    </tr>

                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Created At:
                      </th>
                      <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">
                        {formatDate(getValue(details, "createdAt"))}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Updated At:
                      </th>
                      <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">
                        {formatDate(getValue(details, "updatedAt"))}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Salary Month:
                      </th>
                      <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">
                        {formatDate(getValue(details, "salaryMonth"))}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Approve Date:
                      </th>
                      <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">
                        {formatDate(getValue(details, "approvedDate"))}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PayrollDetails;
