import Heading from "../../components/table/Heading";
import { useParams } from "react-router-dom";

import { getValue } from "../../utils/object";
import { formatDate } from "../../utils/date";
import { useGetSinglePayrollDetails } from "../../hooks/payroll/monthlyPayroll.hook";
import { IPayrollDetailPayroll } from "../../interface/payroll/payrolldetail.interface";

const PayrollDetails = () => {
  const { id } = useParams();
  const { data: details = {} as IPayrollDetailPayroll } =
    useGetSinglePayrollDetails(id!);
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
                    <tr>
                      <th>Employee Name:</th>
                      <td>{getValue(details, "employee.name")}</td>
                    </tr>
                    <tr>
                      <th>Work Station:</th>
                      <td>{getValue(details, "workStation.name")}</td>{" "}
                      {/* Fixed */}
                    </tr>
                    <tr>
                      <th>Working Days:</th>
                      <td>{getValue(details, "workingDays")}</td>
                    </tr>
                    <tr>
                      <th>Working Hours:</th>
                      <td>{getValue(details, "workingHours")}</td>
                    </tr>
                    <tr>
                      <th>Basic Salary:</th>
                      <td>{getValue(details, "basicSalary")}</td>{" "}
                      {/* Removed formatDate, as it's not a date */}
                    </tr>
                    <tr>
                      <th>Allowance:</th>
                      <td>{getValue(details, "totalAllowanceAmount")}</td>{" "}
                      {/* Fixed field */}
                    </tr>
                    <tr>
                      <th>Absence Days:</th>
                      <td>{getValue(details, "leaveTaken")}</td>{" "}
                      {/* Fixed field */}
                    </tr>
                    <tr>
                      <th>Fine:</th>
                      <td>{getValue(details, "fine")}</td>
                    </tr>
                    <tr>
                      <th>Advance Salary:</th>
                      <td>{getValue(details, "advanceSalaryAmount")}</td>{" "}
                      {/* Fixed field */}
                    </tr>
                    <tr>
                      <th>Net Salary:</th>
                      <td>{getValue(details, "netSalary")}</td>
                    </tr>
                    <tr>
                      <th>Over Time Amount:</th>
                      <td>{getValue(details, "overTimeAmount")}</td>
                    </tr>
                    <tr>
                      <th>Leave Used:</th>
                      <td>{getValue(details, "leaveTaken")}</td>{" "}
                      {/* Leave taken is same as used */}
                    </tr>
                    <tr>
                      <th>Total Gross Salary:</th>
                      <td>{getValue(details, "totalGrossSalary")}</td>
                    </tr>
                    <tr>
                      <th>Total Deduction:</th>
                      <td>{getValue(details, "totalDeductAmount")}</td>{" "}
                      {/* Fixed field */}
                    </tr>
                    <tr>
                      <th>Generated Date:</th>
                      <td>{formatDate(getValue(details, "generatedDate"))}</td>
                    </tr>
                    <tr>
                      <th>Status:</th>
                      <td>{getValue(details, "status")}</td>
                    </tr>
                    <tr>
                      <th>Created At:</th>
                      <td>{formatDate(getValue(details, "createdAt"))}</td>
                    </tr>
                    <tr>
                      <th>Updated At:</th>
                      <td>{formatDate(getValue(details, "updatedAt"))}</td>
                    </tr>
                    <tr>
                      <th>Salary Month:</th>
                      <td>{getValue(details, "salaryMonth")}</td>{" "}
                      {/* Removed formatDate since it's a string */}
                    </tr>
                    <tr>
                      <th>Approve Date:</th>
                      <td>{formatDate(getValue(details, "approvedDate"))}</td>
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
