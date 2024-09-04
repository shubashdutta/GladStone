
import { useState, useRef, useEffect, FC } from "react";
import { Link } from "react-router-dom";
import Transition from "../../lib/Transition";
import { getValue } from "../../utils/object";
// import { IoNotificationsOutline } from "react-icons/io5";
import { checkIfEmpty } from "../../utils/validation";
import { IoMdNotificationsOutline } from "react-icons/io";


interface DropdownNotificationsProps {
  align: "left" | "right";
  allNotification: any;
  handleOpen: () => void;
}

const Notifications: FC<DropdownNotificationsProps> = ({
  align,
  allNotification,
  handleOpen,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dropdown = useRef<HTMLDivElement>(null);


  const total = getValue(allNotification, "unseen_notifications");
  const notificationList = getValue(allNotification, "notification");

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`;
  };

  // close on click outside
  useEffect(() => {
    const clickHandler = ({ target }: MouseEvent) => {
      if (!dropdown.current) return;
      if (
        !dropdownOpen ||
        (dropdown.current && dropdown.current.contains(target as Node)) ||
        (trigger.current && trigger.current.contains(target as Node))
      )
        return;
      setDropdownOpen(false);
      handleOpen();
    };
    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dropdownOpen]);

  const handleNotificationIconClick = () => {
    setDropdownOpen(!dropdownOpen);
    if (dropdownOpen) {
      handleOpen();
    }
  };

  return (
    <div className="relative inline-flex">
      <button
        ref={trigger}
        className={`className="p-1 border rounded-full w-10 h-10 flex items-center justify-center hover:bg-slate-200 " ${
          dropdownOpen && "bg-slate-200"
        }`}
        aria-haspopup="true"
        onClick={handleNotificationIconClick}
        aria-expanded={dropdownOpen}
      >
        <IoMdNotificationsOutline className="text-gray-400 text-2xl" />
        {total > 0 && (
          <div className="flex items-center justify-center absolute -top-1 -right-1 w-4 h-4 bg-rose-500 border-2 border-white rounded-full text-[8px] text-white font-bold">
            {total}
          </div>
        )}
      </button>

      <Transition
        className={`origin-top-right z-[1000] absolute top-full -mr-48 sm:mr-0 min-w-80 bg-white  border border-slate-200  py-1.5 rounded shadow-lg overflow-hidden mt-1 ${
          align === "right" ? "right-0" : "left-0"
        }`}
        show={dropdownOpen}
        enter="transition ease-out duration-200 transform"
        enterStart="opacity-0 -translate-y-2"
        enterEnd="opacity-100 translate-y-0"
        leave="transition ease-out duration-200"
        leaveStart="opacity-100"
        leaveEnd="opacity-0"
      >
        <div
          ref={dropdown}
          onFocus={() => setDropdownOpen(true)}
          onBlur={() => setDropdownOpen(false)}
        >
          <div className="text-xs font-semibold text-slate-400 uppercase pt-1.5 pb-2 px-4">
            Notifications
          </div>
          <ul>
            {notificationList &&
              notificationList?.map((item: any) => (
                <li
                  className="border-b border-slate-200 last:border-0"
                  key={item._id}
                >
                  <Link
                    className="block py-2 px-4 hover:bg-slate-50"
                    to="#0"
                    onClick={handleNotificationIconClick}
                  >
                    <span className="block text-sm mb-2">
                     
                      {/* <span className="font-medium text-slate-800 ">
                        Edit your information in a swipe
                      </span>{" "} */}
                      {getValue(item, "notification_text")}
                    </span>
                    <span className="block text-xs font-medium text-slate-400">
                      {formatDate(getValue(item, "created_at"))}
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
          {checkIfEmpty(notificationList) && (
            <>
              <div>
                <div className="block py-2 px-4 hover:bg-slate-50">
                  <span className="block text-sm mb-2">
                    <span className="font-medium text-xs text-slate-400 ">
                      There aren&apos;t any notification at the moment
                    </span>
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </Transition>
    </div>
  );
};

export default Notifications;

