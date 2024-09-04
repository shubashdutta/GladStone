import Heading from "../../../components/table/Heading";
import { useParams } from "react-router-dom";
import { useGetSingleIncomeDetails } from "../../../hooks/finance/income.hook";
import { getValue } from "../../../utils/object";
import { formatDate } from "../../../utils/date";

const IncomeDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSingleIncomeDetails(id!);
  return (
    <>
      <div className="px-4 sm:px-8">
        <Heading heading={"Income Details"} />
        <div className="overflow-x-auto">
          <div className="flex flex-col md:flex-row gap-5 md:gap-10 w-full min-w-max">
            <div className="bg-detailCard p-7 w-full flex-1">
              <h4 className="text-base font-medium border-b border-primary w-fit pb-2 ">
                Income Information
              </h4>
              <div className="py-3 w-full flex-1">
                <table className="w-full whitespace-nowrap sm:whitespace-normal">
                  <tbody>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Client Name:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"client.clientName")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Tax Number:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"client.taxNumber")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Description:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"description")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Due Date:
                      </th>
                      <td className="text-sm text-secondaryText">{formatDate(getValue(details,"dueDate"))}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Amount:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"amount")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Vat Amount:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"vatAmount")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Pay Rate:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"payRate")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Working hour:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"workingHours")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Supplied Manpower:
                      </th>
                      <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">{getValue(details,"suppliedManPower")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Status:
                      </th>
                      <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">{getValue(details,"status")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Created At:
                      </th>
                      <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">{formatDate(getValue(details,"createdAt"))}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Updated At: 
                      </th>
                      <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">{formatDate(getValue(details,"updatedAt"))}</td>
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

export default IncomeDetails;
