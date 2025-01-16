import Heading from "../../components/table/Heading";
import { useParams } from "react-router-dom";

import { getValue } from "../../utils/object";
import { formatDate } from "../../utils/date";
import { useGetSingleLeaveDetails } from "../../hooks/leave/leaveRequest.hook";

const LeaveRequestDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSingleLeaveDetails(id!);
  return (
    <>
      <div className="px-4 sm:px-8">
        <Heading heading={"Leave Requset"} />
        <div className="overflow-x-auto">
          <div className="flex flex-col md:flex-row gap-5 md:gap-10 w-full min-w-max">
            <div className="bg-detailCard p-7 w-full flex-1">
              <h4 className="text-base font-medium border-b border-primary w-fit pb-2 ">
                Request Information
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
                        leave Type :
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "leaveType.type")}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Start Days :
                      </th>
                      <td className="text-sm text-secondaryText">
                        {formatDate(getValue(details, "startDate"))}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        End Days :
                      </th>
                      <td className="text-sm text-secondaryText">
                        {formatDate(getValue(details, "endDate"))}
                      </td>
                    </tr>
                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Duration :
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "duration")}
                      </td>
                    </tr>

                    <tr className="">
                      <th className="text-sm text-primaryText font-medium text-start py-2">
                        Reason:
                      </th>
                      <td className="text-sm text-secondaryText">
                        {getValue(details, "reason")}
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

export default LeaveRequestDetails;
