import Heading from "../../../components/table/Heading";
import { useParams } from "react-router-dom";
import { useGetSingleVendorDetails } from "../../../hooks/company/vendor.hook";
import { getValue } from "../../../utils/object";

const VendorDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSingleVendorDetails(id!);

  return (
    <>
      <div className="px-4 sm:px-8">
        <Heading heading={"Vendor Details"} />
        <div className="overflow-x-auto">
          <div className="flex flex-col gap-5 md:w-1/2 w-full min-w-max">
            <div className="bg-detailCard p-7 w-full">
              <table className="w-full whitespace-nowrap sm:whitespace-normal">
                <tbody>
                  <tr className="">
                    <th className="text-sm text-primaryText font-medium text-start py-2">
                      Company Name:
                    </th>
                    <td className="text-sm text-secondaryText">{getValue(details, "companyName")}</td>
                  </tr>
                  <tr className="">
                    <th className="text-sm text-primaryText font-medium text-start py-2">
                      VAT Number:
                    </th>
                    <td className="text-sm text-secondaryText">{getValue(details, "vatNumber")}</td>
                  </tr>
                  <tr className="">
                    <th className="text-sm text-primaryText font-medium text-start py-2">
                      Email:
                    </th>
                    <td className="text-sm text-secondaryText">{getValue(details, "companyEmail")}</td>
                  </tr>
                  <tr className="">
                    <th className="text-sm text-primaryText font-medium text-start py-2">
                      Contact No.:
                    </th>
                    <td className="text-sm text-secondaryText">{getValue(details, "companyPhoneNumber")}</td>
                  </tr>
                  <tr className="">
                    <th className="text-sm text-primaryText font-medium text-start py-2">
                      Address
                    </th>
                    <td className="text-sm text-secondaryText flex flex-wrap sm:w-[200px]  w-full">
                      {getValue(details, "street")},{getValue(details, "area")},{getValue(details, "city")},{getValue(details, "state")}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="bg-detailCard p-7 w-full">
              <h4 className="text-base font-medium border-b border-primary w-fit pb-2">
                Contact Person
              </h4>
              <table className="w-full whitespace-nowrap">
                <tbody>
                  <tr className="">
                    <th className="text-sm text-primaryText font-medium text-start py-2">
                      Name:
                    </th>
                    <td className="text-sm text-secondaryText">{getValue(details, "contactPersonName")}</td>
                  </tr>
                  <tr className="">
                    <th className="text-sm text-primaryText font-medium text-start py-2">
                      Contact no:
                    </th>
                    <td className="text-sm text-secondaryText">{getValue(details, "contactPersonMobile")}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VendorDetails;
