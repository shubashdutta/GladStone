import { useParams } from "react-router-dom";
import Heading from "../../components/table/Heading";
import { useGetSingleTaskDetails } from "../../hooks/task.hook";
import { getValue } from "../../utils/object";
import { formatDate } from "../../utils/date";

const TaskDetails = () => {
  const { id } = useParams();
  const { data: details } = useGetSingleTaskDetails(id!);

  const handleDownload = (link: string) => {
    window.open(link, "_blank");
  };

  return (
    <>
      <div className="px-4 sm:px-8">
        <Heading heading={"Tasks Details"} />
        <div className="bg-detailCard p-7 w-full lg:w-1/2 rounded-xl">
          <div className="sm:overflow-x-auto overflow-x-scroll ">
            <div className="flex gap-10  min-w-max sm:min-w-full">
              <div className="whitespace-nowrap">
                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Task Title
                </h6>
                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Assigneed
                </h6>
                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Due Date{" "}
                </h6>
                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Priority{" "}
                </h6>
                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Documents
                </h6>
                <h6 className="text-sm text-primaryText font-medium text-start py-2">
                  Description
                </h6>
              </div>
              <div className="">
                <p className="text-sm text-secondaryText py-2">
                  {getValue(details, "title")}
                </p>
                <p className="text-sm text-secondaryText py-2">
                  {getValue(details, "assignedTo.name")}
                </p>
                <p className="text-sm text-secondaryText py-2">
                  {formatDate(getValue(details, "dueDate"))}
                </p>
                <p className="text-sm text-secondaryText py-2">
                  {getValue(details, "priority")}
                </p>

                {details &&
                  details?.files?.map((item: any, index: any) => (
                    <button
                      className="text-sm text-secondaryText py-2 mr-2 underline"
                      key={index}
                      onClick={() => handleDownload(item)}
                    >
                      File {index + 1}
                    </button>
                  ))}

                <p className="text-sm text-secondaryText py-2 text-justify w-[300px] sm:w-full">
                  {getValue(details, "description")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TaskDetails;
