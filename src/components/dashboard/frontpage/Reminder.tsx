import { FaBell } from "react-icons/fa";
import { BsThreeDots } from "react-icons/bs";
const Reminder = () => {
  return (
    <>
      <div className="py-5">
        <h3 className="text-xl font-medium pb-5">Reminder</h3>
        <div className="space-y-2">
          <div className="border flex  items-center justify-between px-4 py-3 rounded-xl">
            <div>
              <h4 className="text-base text-error">Action needed:</h4>
              <p className="text-base">
                Visas for 50 employees are about to expire this month.
              </p>
              <span className="text-xs text-secondaryText">
                Today - 11.30 AM
              </span>
            </div>
            <div className="flex gap-2">
              <FaBell className="text-accent" />
              <BsThreeDots className="text-secondaryText" />
            </div>
          </div>
          <div className="border flex  items-center justify-between px-4 py-3 rounded-xl">
            <div>
              <h4 className="text-base text-error">Action needed:</h4>
              <p className="text-base">
                Visas for 50 employees are about to expire this month.
              </p>
              <span className="text-xs text-secondaryText">
                Today - 11.30 AM
              </span>
            </div>
            <div className="flex gap-2">
              <FaBell className="text-accent" />
              <BsThreeDots className="text-secondaryText" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Reminder;
