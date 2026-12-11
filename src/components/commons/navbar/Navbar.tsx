// import React, { Dispatch, SetStateAction } from "react";
// // import { IoMdNotificationsOutline } from "react-icons/io";
// import AvatarImage from "../../../assets/img_avatar.png";
// import UserDropDown from "./UserDropDown";
// import { getValue } from "../../../utils/object";
// import { useAuthContext } from "../../../hooks/contextConsumer.hook";
// import Notifications from "../../dropdown/Notifications";
// import {
//   useGetAllNotification,
//   useMarkAsRead,
// } from "../../../hooks/notification.hook";

// interface NavbarProps {
//   sidebarOpen: boolean;
//   setSidebarOpen: Dispatch<SetStateAction<boolean>>;
// }
// const Navbar: React.FC<NavbarProps> = ({ sidebarOpen, setSidebarOpen }) => {
//   const { userProfile } = useAuthContext();

//   const { data: allNotification } = useGetAllNotification();
//   const { mutateAsync: markAsRead } = useMarkAsRead();
//   const total = getValue(allNotification, "unseen_notifications");

//   const handleOpen = async () => {
//     if (total < 1) return;
//     const notificationIds = getValue(allNotification, "notification")?.map(
//       (item: any) => item.id
//     );
//     const body = {
//       notification_ids: notificationIds,
//     };
//     await markAsRead(body);
//   };

//   return (
//     <div className="p-2 pt-4 lg:pt-5 flex justify-between items-center ">
//       <div className="flex gap-4 items-center">
//         <button
//           className="text-slate-500 hover:text-slate-600 lg:hidden"
//           aria-controls="sidebar"
//           aria-expanded={sidebarOpen}
//           onClick={(e) => {
//             e.stopPropagation();
//             setSidebarOpen(!sidebarOpen);
//           }}
//         >
//           <span className="sr-only">Open sidebar</span>
//           <svg
//             className="w-6 h-6 fill-current"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <rect x="4" y="5" width="16" height="2" />
//             <rect x="4" y="11" width="16" height="2" />
//             <rect x="4" y="17" width="16" height="2" />
//           </svg>
//         </button>
//       </div>
//       <div className="flex items-center gap-2">
//         {/* <button className="p-1 border rounded-full w-10 h-10 flex items-center justify-center ">
//           <IoMdNotificationsOutline className="text-2xl" />
//         </button> */}

//         <Notifications
//           align="right"
//           allNotification={allNotification}
//           handleOpen={handleOpen}
//         />
//         <UserDropDown
//           img={AvatarImage}
//           name={`${getValue(userProfile, "name")}`}
//           email={`${getValue(userProfile, "email")}`}
//           userProfile={userProfile}
//         />
//       </div>
//     </div>
//   );
// };

// export default Navbar;

import React, { Dispatch, SetStateAction } from "react";
import AvatarImage from "../../../assets/img_avatar.png";
import UserDropDown from "./UserDropDown";
import { getValue } from "../../../utils/object";
import { useAuthContext } from "../../../hooks/contextConsumer.hook";
import Notifications from "../../dropdown/Notifications";
import {
  useGetAllNotification,
  useMarkAsRead,
} from "../../../hooks/notification.hook";
import { FaBars } from "react-icons/fa6";
import { BiLeftArrow, BiRightArrow } from "react-icons/bi";

interface NavbarProps {
  sidebarOpen: boolean;
  setSidebarOpen: Dispatch<SetStateAction<boolean>>;
  sidebarExpanded?: boolean;
  setSidebarExpanded?: Dispatch<SetStateAction<boolean>>;
}

const Navbar: React.FC<NavbarProps> = ({
  sidebarOpen,
  setSidebarOpen,
  sidebarExpanded = true,
  setSidebarExpanded,
}) => {
  const { userProfile } = useAuthContext();

  const { data: allNotification } = useGetAllNotification();
  const { mutateAsync: markAsRead } = useMarkAsRead();
  const total = getValue(allNotification, "unseen_notifications");

  const handleOpen = async () => {
    if (total < 1) return;
    const notificationIds = getValue(allNotification, "notification")?.map(
      (item: any) => item.id,
    );
    const body = {
      notification_ids: notificationIds,
    };
    await markAsRead(body);
  };

  const handleDesktopToggle = () => {
    if (setSidebarExpanded) {
      setSidebarExpanded((prev) => !prev);
    }
  };

  return (
    <div className="p-2 pt-4 lg:pt-5 flex justify-between items-center border-b border-slate-100 bg-white">
      <div className="flex gap-3 items-center">
        {/* Mobile sidebar toggle */}
        <button
          type="button"
          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-800 hover:bg-slate-50 lg:hidden cursor-pointer"
          aria-controls="sidebar"
          aria-expanded={sidebarOpen}
          onClick={(e) => {
            e.stopPropagation();
            setSidebarOpen(!sidebarOpen);
          }}
        >
          <span className="sr-only">Open sidebar</span>
          <svg
            className="w-5 h-5 fill-current"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="4" y="5" width="16" height="2" />
            <rect x="4" y="11" width="16" height="2" />
            <rect x="4" y="17" width="16" height="2" />
          </svg>
        </button>

        {/* Desktop sidebar expand / collapse toggle */}
        {setSidebarExpanded && (
          <button
            type="button"
            onClick={handleDesktopToggle}
            className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 text-sm font-medium transition cursor-pointer"
            aria-label="Toggle sidebar"
            aria-expanded={sidebarExpanded}
          >
            {/* <FaBars className="text-lg" /> */}
            <span>{sidebarExpanded ? <BiLeftArrow /> : <BiRightArrow />}</span>
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Notifications
          align="right"
          allNotification={allNotification}
          handleOpen={handleOpen}
        />
        <UserDropDown
          img={AvatarImage}
          name={`${getValue(userProfile, "name")}`}
          email={`${getValue(userProfile, "email")}`}
          userProfile={userProfile}
        />
      </div>
    </div>
  );
};

export default Navbar;
