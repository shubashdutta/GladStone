import Heading from "../../../components/table/Heading";
import { useParams } from "react-router-dom";

import { getValue } from "../../../utils/object";
import { formatDate } from "../../../utils/date";
import { useGetSingleExpensesDetails } from "../../../hooks/finance/expenses.hook";

const ExpensesDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSingleExpensesDetails(id!);
  return (
    <>
      <div className="px-4 sm:px-8">
        <Heading heading={"Expense Details"} />
        <div className="overflow-x-auto">
          <div className="flex flex-col md:flex-row gap-5 md:gap-10 w-full min-w-max">
            <div className="bg-detailCard p-7 w-full flex-1">
              <h4 className="text-base font-medium border-b border-primary w-fit pb-2 ">
                Expense Information
              </h4>
              <div className="py-3 w-full flex-1">
                <table className="w-full whitespace-nowrap sm:whitespace-normal">
                  <tbody>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Vendor:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "vendor")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Invoice :
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "invoice")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Expense Date:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {formatDate(getValue(details, "expenseDate"))}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Currency:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "currency")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Vat Amount:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "vatAmount")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Total Amount:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "totalAmount")}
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

export default ExpensesDetails;
