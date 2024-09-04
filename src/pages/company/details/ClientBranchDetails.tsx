import Heading from "../../../components/table/Heading";
import { useParams } from "react-router-dom";
import { useGetSingleClientBranchDetails } from "../../../hooks/client.hook";
import { getValue } from "../../../utils/object";

const ClientBranchDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSingleClientBranchDetails(id!);
  console.log({ details });

  return (
    <>
      <div className="px-4 sm:px-8">
        <Heading heading={"Client Branch Details"} />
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
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "client.clientName")}
                      </td>
                    </tr>

                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Branch Name:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "branchName")}
                      </td>
                    </tr>

                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Supplied manpower:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "client.suppliedManPower")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Branch Email:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "branchEmail")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Address:
                      </th>
                      <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">
                        {getValue(details, "street")},
                        {getValue(details, "area")},{getValue(details, "city")},
                        {getValue(details, "state")}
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

export default ClientBranchDetails;
