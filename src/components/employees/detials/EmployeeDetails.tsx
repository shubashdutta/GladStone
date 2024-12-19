import Heading from "../../table/Heading";
import PersonalDetails from "./PersonalDetails";
import EmployementInformation from "./EmployementInformation";
import VisaCompliance from "./VisaCompliance";
// import { FaRegEdit } from "react-icons/fa";
import BasicTab from "../../custom/BasicTab";
import { useParams } from "react-router-dom";
import { getValue } from "../../../utils/object";
import { useGetSingleEmployeeDetails } from "../../../hooks/employee.hook";
import DummyImage from "../../../assets/img_avatar.png";
import CircleChart from "../../chart/CircleChart";

const EmployeeDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSingleEmployeeDetails(id!);

  const Tabs = [
    {
      label: "Personal Details",
      content: <PersonalDetails data={details && details} />,
    },
    {
      label: "Employment Information",
      content: <EmployementInformation data={details && details} />,
    },
    {
      label: "Visa Compliance",
      content: <VisaCompliance data={details && details} />,
    },
  ];
  return (
    <>
      <div className="px-8  ">
        <Heading
          heading={"Employees Details"}
          buttonshow={false}
          buttontitle="Edit"
        />
        <div className="overflow-x-auto pb-5">
          <div className="border shadow pt-5 px-12 rounded-xl min-w-[1000px]">
            <div className="flex justify-between pb-10">
              {/* user image and name post */}
              <div className="flex gap-12 items-center">
                <div>
                  <img
                    src={getValue(details, "profile.profile") || DummyImage}
                    alt="image"
                    className="w-20 h-20 rounded-full "
                  />
                </div>
                <div>
                  <h4 className="text-xl font-semibold">
                    {getValue(details, "profile.name")}
                  </h4>
                  <p className="text-secondaryText text-base flex items-center gap-2">
                    {getValue(details, "profile.company.companyName")}{" "}
                    {/* <FaRegEdit className="text-primary" /> */}
                  </p>
                  <span className="text-sm">
                    {getValue(details, "profile.job.title")}
                  </span>
                </div>
              </div>
              {/* leave */}
              <div className="pt-5 grid grid-cols-3 gap-5">
                <div className="shadow-lg p-3 rounded-xl">
                  <p className="text-base font-semibold mb-2">Total Leave</p>
                  <CircleChart
                    available={20}
                    used={8}
                    firstColor="#FF0000"
                    secondColor="#E8E8E8"
                  />
                </div>
                <div className="shadow-lg p-3 rounded-xl">
                  <p className="text-base font-semibold mb-2">Sick Leave</p>
                  <CircleChart
                    available={3}
                    used={12}
                    firstColor="#22c55e"
                    secondColor="#E8E8E8"
                  />
                </div>
                <div className="shadow-lg p-3 rounded-xl">
                  <p className="text-base font-semibold mb-2">Casual Leave</p>
                  <CircleChart
                    available={1}
                    used={12}
                    firstColor="#3b82f6"
                    secondColor="#E8E8E8"
                  />
                </div>

                {/* <p className="text-error text-base">
                  50 days due to home visit
                </p>
                <p className="text-primary text-base hover:cursor-pointer">
                  Change Password
                </p> */}
              </div>
            </div>
            <div>
              <BasicTab tabs={Tabs} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeeDetails;
