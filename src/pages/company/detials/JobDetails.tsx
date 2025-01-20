import Heading from "../../../components/table/Heading";
import { useParams } from "react-router-dom";
import { getValue } from "../../../utils/object";
import { useGetSingleJobDetails } from "../../../hooks/jobs.hook";

const JobDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSingleJobDetails(id!);
  return (
    <>
      <div className="px-4 sm:px-8">
        <Heading heading={"Job Detail"} />
        <div className="bg-detailCard p-7 w-full md:w-1/2">
          <div className="flex gap-5 pb-4">
            <img
              src={getValue(details, "icon")}
              alt="logo"
              className="w-14 h-14 rounded-full"
            />
            <p>
              <h3 className="text-lg font-medium">
                {getValue(details, "title")}
              </h3>{" "}
              <span className="text-xs text-secondaryText">
                {getValue(details, "jobDescription")}
              </span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-10 ">
            <p className="text-justify text-sm text-secondaryText font-bold">
              From {getValue(details, "department.name")} Department
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default JobDetails;
