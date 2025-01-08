import { getValue } from "../../../utils/object";

interface Props {
  data: any;
}

const PersonalDetails: React.FC<Props> = ({ data }) => {
  return (
    <>
      <div className="  flex flex-col lg:flex-row justify-between gap-10 py-10 ">
        <div className="flex flex-col gap-3 p-5 bg-tableColor shadow-sm rounded-xl w-full">
          <h2 className="text-lg">Personal Data</h2>
          <table className="w-full h-full">
            <tbody className="">
              <tr className="">
                <td className="text-base text-primaryText font-medium">
                  Full Name :
                </td>
                <td className="text-secondaryText text-sm">
                  {getValue(data, "profile.name")}
                </td>
              </tr>
              {/* <tr className="">
                <td className="text-lg text-primaryText font-medium ">
                  Date of Birth
                </td>
                <td className="text-secondaryText text-lg">14 Jan 1978</td>
              </tr> */}
              <tr className="">
                <td className="text-base text-primaryText font-medium">
                  {" "}
                  Nationality :
                </td>
                <td className="text-secondaryText text-base">
                  {getValue(data, "profile.nationality")}
                </td>
              </tr>
              <tr className="">
                <td className="text-base text-primaryText font-medium">
                  Gender :
                </td>
                <td className="text-secondaryText text-base">
                  {getValue(data, "profile.gender")}
                </td>
              </tr>
              {/* <tr className="">
                <td className="text-base text-primaryText font-medium">
                  User Id
                </td>
                <td className="text-secondaryText text-base">Dawa Tamang</td>
              </tr>
              <tr className="">
                <td className="text-base text-primaryText font-medium">
                  Password
                </td>
                <td className="text-secondaryText text-base">dawa123</td>
              </tr> */}
            </tbody>
          </table>
        </div>
        <div className=" w-full p-5 rounded-xl bg-tableColor h-fit">
          <h2 className="text-lg pb-2">Contact</h2>
          <table className="w-full h-full">
            <tbody className="">
              <tr className="">
                <td className="text-base text-primaryText font-medium ">
                  Contact Number
                </td>
                <td className="text-secondaryText text-base">
                  {getValue(data, "profile.contact")}
                </td>
              </tr>
              <tr className="">
                <td className="text-base text-primaryText font-medium">
                  Email Address
                </td>
                <td className="text-secondaryText text-base">
                  {getValue(data, "profile.email")}
                </td>
              </tr>
              {/* <tr className="">
                <td className="text-lg text-primaryText font-medium">
                  {" "}
                   Address
                </td>
                <td className="text-secondaryText text-lg">{getValue(data, "")}</td>
              </tr> */}
              {/* <tr className="">
                <td className="text-lg text-primaryText font-medium">
                  Current Address
                </td>
                <td className="text-secondaryText text-lg">Dubai,UAE</td>
              </tr> */}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default PersonalDetails;
