import { useParams } from "react-router-dom";
import Heading from "../../../components/table/Heading";

import { getValue } from "../../../utils/object";
import { formatDate } from "../../../utils/date";
import { useGetSingleMedicalInsuranceDetails } from "../../../hooks/legalprocess/medicalInsurance.hook";
const MedicalInsuranceDetails = () => {
  const { id } = useParams();

  const { data: details } = useGetSingleMedicalInsuranceDetails(id!);

  return (
    <>
      <div className="px-4 sm:px-8">
        <Heading heading={"Visa Details"} />
        <div className="bg-detailCard p-7 w-full lg:w-1/2 rounded-xl">
          <div className="sm:overflow-x-auto overflow-x-scroll ">
            <div className="flex gap-10  min-w-max sm:min-w-full">
              <div className="whitespace-nowrap">
                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Name
                </h6>
                {/*  <h6 className="text-sm text-primaryText font-medium text-start py-2">Employee ID</h6> */}
                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Applied By
                </h6>
                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Applied Date
                </h6>
                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Priority
                </h6>
                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Status
                </h6>

                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Notes
                </h6>
              </div>
              <div className="">
                <p className="text-sm text-secondaryText py-2">
                  {getValue(details, "appliedFor.name")}
                </p>
                {/*               <p className="text-sm text-secondaryText py-2">{getValue(details,"")}</p> */}
                <p className="text-sm text-secondaryText py-2">
                  {getValue(details, "appliedBy.name")}
                </p>
                <p className="text-sm text-secondaryText py-2">
                  {formatDate(getValue(details, "appliedDate"))}
                </p>
                <p className="text-sm text-secondaryText py-2">
                  {getValue(details, "priority")}
                </p>
                <p className="text-sm text-secondaryText py-2">
                  {getValue(details, "status")}
                </p>

                <p className="text-sm text-secondaryText py-2 text-justify w-[300px] sm:w-full">
                  {getValue(details, "notes")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-detailCard p-7 w-full lg:w-1/2 rounded-xl mt-5">
          <h3 className="text-primaryDark font-semibold">Expenses</h3>
          <table className="w-full mt-4 border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 px-4 text-sm">Title</th>
                <th className="text-left py-2 px-4 text-sm">Amount</th>
              </tr>
            </thead>
            <tbody>
              {details?.expenses.map((item: any, index: any) => (
                <tr key={index} className="border-b">
                  <td className="py-2 px-4 text-sm text-slate-600">
                    {item.title}
                  </td>

                  <td className="py-2 px-4 text-sm text-slate-600">
                    {item.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default MedicalInsuranceDetails;
