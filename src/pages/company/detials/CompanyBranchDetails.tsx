import Heading from "../../../components/table/Heading";
import { useParams } from "react-router-dom";
import { useGetSingleCompanyBranchDetails } from "../../../hooks/company.hook";
import { getValue } from "../../../utils/object";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt, FaUser } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import DummyImage from "../../../assets/img_avatar.png";
const CompanyBranchDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSingleCompanyBranchDetails(id!);
  return (
    <>
      <div className="px-4 sm:px-8">
        <Heading heading={"Company Branch Details"} />
        <div className="bg-detailCard p-7 max-w-lg  ">
          <div className="flex gap-5 pb-4">
            <img
              src={getValue(details, "logo") || DummyImage}
              alt="logo"
              className="w-14 h-14 rounded-full"
            />
            <p>
              <h3 className="text-lg font-medium">
                {getValue(details, "branchName")}
              </h3>{" "}
              <span className="text-xs text-secondaryText">
                {getValue(details, "taxNumber")}
              </span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 ">
            <div>
              <h4 className="text-base font-medium border-b border-primary w-fit pb-2 ">
                Company Information
              </h4>
              <table>
                <tbody>
                  <tr>
                    <td className=" pr-3 pt-3">
                      <MdEmail className="text-primary text-xl" />
                    </td>
                    <td className="text-sm pt-3">
                      {getValue(details, "branchEmail")}
                    </td>
                  </tr>
                  <tr>
                    <td className=" pr-3 pt-3">
                      <FaPhoneAlt className="text-primary text-xl" />
                    </td>
                    <td className="text-sm pt-3">
                      {getValue(details, "branchPhoneNumber")}
                    </td>
                  </tr>
                  <tr>
                    <td className=" pr-3 pt-3">
                      <IoLocationOutline className="text-primary text-xl" />
                    </td>
                    <td className="text-sm pt-3 flex flex-wrap">
                      {getValue(details, "street")},{getValue(details, "area")},
                      {getValue(details, "city")},{getValue(details, "state")}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
              <h4 className="text-base font-medium border-b border-primary w-fit pb-2  ">
                Contact Person
              </h4>
              <table className="whitespace-nowrap">
                <tbody>
                  <tr className="">
                    <td className=" pr-3 pt-3">
                      <FaUser className="text-primary text-xl" />
                    </td>
                    <td className="text-sm pt-3">
                      {getValue(details, "contactPersonName")}
                    </td>
                  </tr>
                  <tr>
                    <td className=" pr-3 pt-3">
                      {" "}
                      <FaPhoneAlt className="text-primary text-xl" />
                    </td>
                    <td className="text-sm pt-3">
                      {getValue(details, "contactPersonMobile")}
                    </td>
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

export default CompanyBranchDetails;
