import { FaBell } from "react-icons/fa";
import { BsThreeDots } from "react-icons/bs";
import { useGetReminderDetails } from "../../../hooks/dashboard.hook";
import { getValue } from "../../../utils/object";
const Reminder = () => {
  const { data: reminder } = useGetReminderDetails();

  return (
    <>
      <div className="py-5">
        <h3 className="text-xl font-medium pb-5">Reminder</h3>
        {reminder?.reminders?.results?.length === 0 && "No reminder"}
        {reminder?.reminders?.results?.map((item: any) => (
          <div className="space-y-2">
            <div className="border flex  items-center justify-between px-4 py-3 rounded-xl">
              <div>
                <h4 className="text-base text-error">Action needed:</h4>
                <p className="text-base">{getValue(item, "title")}</p>
                <span className="text-xs text-secondaryText">
                  Remaining Days {getValue(item, "remainingDays")}
                </span>
              </div>
              <div className="flex gap-2">
                <FaBell className="text-accent" />
                <BsThreeDots className="text-secondaryText" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Reminder;
