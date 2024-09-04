import { getValue } from "../../../utils/object";

interface Props {
  data: any;
}
const EmployementInformation: React.FC<Props> = ({ data }) => {
  return (
    <>
      <div className="flex flex-col ">
        <div className="  flex justify-between  py-10">
          <div className="px-4 py-8 bg-tableColor shadow-sm rounded-xl w-full">
            <table className=" w-full ">
              <tbody>
                <tr className="">
                  <td className="text-lg text-primaryText font-medium px-4">
                    Job Title:
                  </td>
                  <td className="text-secondaryText text-lg px-4">
                    {getValue(data, "profile.job.title")}
                  </td>
                </tr>
                <tr className="">
                  <td className="text-lg text-primaryText font-medium px-4">
                    Company:
                  </td>
                  <td className="text-secondaryText text-lg px-4">
                    {getValue(data, "profile.company.companyName")}
                  </td>
                </tr>
                <tr className="">
                  <td className="text-lg text-primaryText font-medium px-4">
                    Wokrstation:
                  </td>
                  <td className="text-secondaryText text-lg px-4">
                    {getValue(data, "profile.workStation.name")}
                  </td>
                </tr>
                <tr className="">
                  <td className="text-lg text-primaryText font-medium whitespace-nowrap  flex px-4">
                    Job Description:
                  </td>
                  <td className="text-secondaryText text-lg text-justify px-4">
                    {getValue(data, "profile.job.jobDescription")}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="  flex justify-between gap-10 ">
          <div className="flex flex-col gap-3 p-8 bg-tableColor shadow-sm rounded-xl w-full">
            <table>
              <tbody>
                <tr>
                  <td className="text-lg text-primaryText font-medium">
                    Working Hour
                  </td>
                  <td className="text-secondaryText text-lg ">
                    {getValue(data, "profile.workingHours")} hrs. per day
                  </td>
                </tr>
                <tr>
                  <td className="text-lg text-primaryText font-medium">
                    Total Working Days
                  </td>
                  <td className="text-secondaryText text-lg ">
                    {getValue(data, "profile.workingDays")} days per month
                  </td>
                </tr>
                <tr>
                  <td className="text-lg text-primaryText font-medium">
                    Home Return Leave
                  </td>
                  <td className="text-secondaryText text-lg ">1 months</td>
                </tr>
                <tr>
                  <td className="text-lg text-primaryText font-medium">
                    Home Return Air Ticket
                  </td>
                  <td className="text-secondaryText text-lg ">Provided</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-1 p-8 bg-tableColor shadow-sm rounded-xl w-full">
            <h4 className="text-lg text-primaryText font-medium">
              Equipment & Accessories:
            </h4>
            {getValue(data, "profile.equipments").map((item: any, index: any) => (
              <span className="text-secondaryText text-lg" key={index}>
                {item.replace(/['"]+/g, "")}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployementInformation;
