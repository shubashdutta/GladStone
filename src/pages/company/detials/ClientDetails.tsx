import Heading from "../../../components/table/Heading";
import { useParams } from "react-router-dom";
import { useGetSingleClientDetails } from "../../../hooks/client.hook";
import { getValue } from "../../../utils/object";

const ClientDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSingleClientDetails(id!);

  return (
    <>
      <div className="px-4 sm:px-8">
        <Heading heading={"Client Details"} />
        <div className="overflow-x-auto">
          <div className="flex flex-col md:flex-row gap-5 md:gap-10 w-full min-w-max">
            <div className="bg-detailCard p-7 w-full flex-1">
              <h4 className="text-base font-medium border-b border-primary w-fit pb-2 ">
                Company Information
              </h4>
              <div className="py-3 w-full flex-1">
                <table className="w-full whitespace-nowrap sm:whitespace-normal">
                  <tbody>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Client Name:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"clientName")}</td>
                    </tr>
                    {/* <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Job Type:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"jobType")}</td>
                    </tr> */}
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Supplied manpower:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"suppliedManPower")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Working Hours/day:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"workingHours")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Working Days/week:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"workingDays")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Holidays/year:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"holidays")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Pay Rate/hour:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"payRate")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Monthly Salary/hour:
                      </th>
                      <td className="text-sm text-secondaryText">{getValue(details,"monthlySalary")}</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Address:
                      </th>
                      <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">{getValue(details,"street")},{getValue(details,"area")},{getValue(details,"city")},{getValue(details,"state")}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
     {/*        <div className="flex flex-col gap-5 md:gap-10 max-w-full flex-1">
              <div className="bg-detailCard p-7 w-full">
                <h4 className="text-base font-medium border-b border-primary w-fit pb-2 ">
                  Client Branch
                </h4>
                <table className="whitespace-nowrap w-full">
                  <tbody>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Branch Name:
                      </th>
                      <td className="text-sm text-secondaryText">Dawa Tamang</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Email:
                      </th>
                      <td className="text-sm text-secondaryText">Dawa Tamang</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Address:
                      </th>
                      <td className="text-sm text-secondaryText">Dawa Tamang</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="bg-detailCard p-7 w-full">
                <h4 className="text-base font-medium border-b border-primary w-fit pb-2 ">
                  Contact Person
                </h4>
                <table className="w-full">
                  <tbody>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Name:
                      </th>
                      <td className="text-sm text-secondaryText">Dawa Tamang</td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Contact no:
                      </th>
                      <td className="text-sm text-secondaryText">Dawa Tamang</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default ClientDetails;
