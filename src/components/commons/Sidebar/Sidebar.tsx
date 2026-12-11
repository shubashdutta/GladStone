// import React, { useState, useEffect, useRef } from "react";
// import { NavLink, useLocation, useNavigate } from "react-router-dom";
// import { FaAnglesLeft, FaAngleDown, FaAngleUp } from "react-icons/fa6";
// import { IoPower } from "react-icons/io5";
// import SidebarLinkGroup from "./SidebarLinkGroup";
// import { SIDE_BAR_ITEMS } from "../../../constants/sidebar";
// import { getValue } from "../../../utils/object";
// // import { PATH } from "../../constant/path";
// import { useAuthContext } from "../../../hooks/contextConsumer.hook";
// import { removeCookie } from "../../../utils/cookie";
// import { AUTH_COOKIE_CONFIG } from "../../../constants/common";
// import Logo from "../../../assets/img/logo.png";
// import PermissionWrapper from "../../../layout/PermissionWrapper";
// import PATH from "../../../constants/path";
// interface SideBarProps {
//   sidebarOpen: boolean;
//   setSidebarOpen: (val: boolean) => unknown;
// }

// const SideBar: React.FC<SideBarProps> = ({ sidebarOpen, setSidebarOpen }) => {
//   const location = useLocation();
//   const { pathname } = location;
//   const navigate = useNavigate();

//   const { setIsLoggedIn } = useAuthContext();

//   const trigger = useRef<HTMLButtonElement | null>(null);
//   const sidebar = useRef<HTMLDivElement | null>(null);

//   const storedSidebarExpanded = localStorage.getItem("sidebar-expanded");
//   const [sidebarExpanded, setSidebarExpanded] = useState(
//     storedSidebarExpanded === null ? false : storedSidebarExpanded === "true",
//   );
//   // close on click outside
//   useEffect(() => {
//     const clickHandler = ({ target }: { target: EventTarget | null }) => {
//       if (!sidebar.current || !trigger.current) return;
//       if (
//         !sidebarOpen ||
//         sidebar.current.contains(target as Node) ||
//         trigger.current.contains(target as Node)
//       )
//         return;
//       setSidebarOpen(false);
//     };
//     document.addEventListener("click", clickHandler);
//     return () => document.removeEventListener("click", clickHandler);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [sidebarOpen]);

//   // close if the esc key is pressed
//   useEffect(() => {
//     const keyHandler = ({ keyCode }: { keyCode: number }) => {
//       if (!sidebarOpen || keyCode !== 27) return;
//       setSidebarOpen(false);
//     };
//     document.addEventListener("keydown", keyHandler);
//     return () => document.removeEventListener("keydown", keyHandler);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [sidebarOpen]);

//   useEffect(() => {
//     localStorage.setItem("sidebar-expanded", String(sidebarExpanded));
//     if (sidebarExpanded) {
//       document.querySelector("body")?.classList.add("sidebar-expanded");
//     } else {
//       document.querySelector("body")?.classList.remove("sidebar-expanded");
//     }
//   }, [sidebarExpanded]);

//   const onLogoutClick = () => {
//     setIsLoggedIn(false);
//     removeCookie(AUTH_COOKIE_CONFIG.loggedInCookie);
//     removeCookie(AUTH_COOKIE_CONFIG.userAccessToken);
//     removeCookie(AUTH_COOKIE_CONFIG.userRefreshToken);
//   };

//   return (
//     <div>
//       <div
//         className={`fixed inset-0 bg-primary bg-opacity-30 z-40 lg:hidden lg:z-auto transition-opacity duration-200 ${
//           sidebarOpen ? "opacity-100 " : "opacity-0 pointer-events-none"
//         }`}
//         aria-hidden="true"
//       ></div>

//       <div
//         id="sidebar"
//         ref={sidebar}
//         className={`flex flex-col absolute z-40 left-0 top-0 lg:static lg:left-auto lg:top-auto lg:translate-x-0 h-screen overflow-y-scroll lg:overflow-y-auto no-scrollbar lg:sidebar-expanded:!w-52 2xl:!w-52 shrink-0 bg-primaryDark pl-4 transition-all duration-200 ease-in-out ${
//           sidebarOpen ? "translate-x-0 w-56" : "-translate-x-56  w-24"
//         } lg:${
//           sidebarExpanded ? "translate-x-0 w-56" : "-translate-x-56  w-24"
//         }`}
//       >
//         {/* Sidebar header */}
//         <div className="flex justify-between mb-3 pr-3 sm:px-2 ">
//           {/* Close button */}
//           <button
//             ref={trigger}
//             className="lg:hidden text-slate-500 hover:text-slate-400"
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//             aria-controls="sidebar"
//             aria-expanded={sidebarOpen}
//           >
//             <span className="sr-only">Close sidebar</span>
//             <FaAnglesLeft className="text-xl" />
//           </button>
//           <button className="block" onClick={() => navigate(PATH.dashboard)}>
//             <div className=" flex items-center py-2">
//               <img
//                 src={Logo}
//                 alt="GladStone"
//                 className={` ${sidebarExpanded ? "" : ""}`}
//               />
//             </div>
//           </button>
//           {/* Logo */}
//           <NavLink end to="/" className="block">
//             {/* <img
//               src={CompanyDetails.logo}
//               alt="hye"
//               className={` ${sidebarExpanded ? "h-10 w-auto" : "h-auto w-auto"}`}
//             /> */}
//           </NavLink>
//         </div>

//         {/* Links */}
//         <div className="bg-primary">
//           {/* Pages group */}
//           <div>
//             <h3 className="text-xs uppercase text-slate-500 font-semibold pl-3">
//               <span
//                 className={`hidden  2xl:hidden text-center w-6${
//                   sidebarExpanded ? "lg:block" : "lg:hidden"
//                 }`}
//                 aria-hidden="true"
//               >
//                 •••
//               </span>
//             </h3>
//             <ul className="mt-0 flex flex-col gap-0 pr-3">
//               {SIDE_BAR_ITEMS.map((data) => {
//                 const hasChildren = getValue(data, "children", []).length > 0;

//                 const childrenLinks = data.children?.map((child) => child.link);

//                 const isActive = childrenLinks?.includes(pathname) || false;

//                 return (
//                   <>
//                     {hasChildren ? (
//                       // <PermissionWrapper permissions={data.permissions}>
//                       <SidebarLinkGroup
//                         activecondition={isActive}
//                         key={data.title}
//                         permissions={data.permissions}
//                       >
//                         {(handleClick, open) => {
//                           return (
//                             <>
//                               <a
//                                 href="#0"
//                                 className={`block text-slate-200 truncate transition  duration-150 ${
//                                   isActive
//                                     ? "hover:text-slate-200"
//                                     : "hover:text-white"
//                                 }`}
//                                 onClick={(e) => {
//                                   e.preventDefault();
//                                   sidebarExpanded
//                                     ? handleClick()
//                                     : setSidebarExpanded(true);
//                                 }}
//                               >
//                                 <div className="flex items-center justify-between">
//                                   <div className="flex items-center">
//                                     <div className="text-3xl text-gray-400 shrink-0">
//                                       {data.icon}
//                                     </div>

//                                     <span
//                                       className={`text-sm font-medium ml-3 2xl:opacity-100 duration-200 ${
//                                         sidebarOpen || sidebarExpanded
//                                           ? "lg:opacity-100"
//                                           : "lg:opacity-0"
//                                       }`}
//                                     >
//                                       {data.title}
//                                     </span>
//                                   </div>
//                                   {/* Icon */}
//                                   <div className="flex shrink-0 ml-2 text-slate-400 text-sm">
//                                     {open ? <FaAngleUp /> : <FaAngleDown />}
//                                   </div>
//                                 </div>
//                               </a>
//                               <div
//                                 className={` 2xl:block ${
//                                   sidebarOpen || sidebarExpanded
//                                     ? "lg:block"
//                                     : "lg:hidden"
//                                 }`}
//                               >
//                                 <ul
//                                   className={`pl-9 mt-1 ${!open && "hidden"}`}
//                                 >
//                                   {data.children?.map((child) => (
//                                     <PermissionWrapper
//                                       permissions={child.permissions}
//                                     >
//                                       <li
//                                         className="mb-1 last:mb-0"
//                                         key={child.title}
//                                       >
//                                         <NavLink
//                                           end
//                                           to={child.link}
//                                           className={({ isActive }) =>
//                                             "block transition duration-150 truncate " +
//                                             (isActive
//                                               ? "text-secondary"
//                                               : "text-slate-200 hover:text-slate-200")
//                                           }
//                                         >
//                                           <span
//                                             className={`text-sm font-medium 2xl:opacity-100 duration-200 ${
//                                               sidebarOpen || sidebarExpanded
//                                                 ? "opacity-100"
//                                                 : "opacity-0"
//                                             }`}
//                                           >
//                                             {child.title}
//                                           </span>
//                                         </NavLink>
//                                       </li>
//                                     </PermissionWrapper>
//                                   ))}
//                                 </ul>
//                               </div>
//                             </>
//                           );
//                         }}
//                       </SidebarLinkGroup>
//                     ) : (
//                       // </PermissionWrapper>
//                       <PermissionWrapper permissions={data.permissions}>
//                         <li
//                           className={`px-3 py-2 rounded-r-xl mb-0.5 last:mb-0 ${
//                             pathname.includes(data.link!) && "bg-primaryDark"
//                           }`}
//                           key={data.title}
//                         >
//                           <NavLink
//                             end
//                             to={data.link!}
//                             className={`block text-slate-200 truncate transition duration-150 ${
//                               pathname.includes(data.link!)
//                                 ? "hover:text-slate-200"
//                                 : "hover:text-white"
//                             }`}
//                           >
//                             <div className="flex items-center justify-between">
//                               <div className="grow flex items-center">
//                                 <div className="text-gray-400 shrink-0">
//                                   {data.icon}
//                                 </div>

//                                 <span
//                                   className={`text-sm font-medium ml-3  2xl:opacity-100 duration-200 ${
//                                     sidebarOpen || sidebarExpanded
//                                       ? "opacity-100"
//                                       : "opacity-0"
//                                   }`}
//                                 >
//                                   {data.title}
//                                 </span>
//                               </div>
//                               {/* Badge */}
//                               {/* {data.link === PATH.message && (
//                               <div className="flex flex-shrink-0 ml-2">
//                                 <span className="inline-flex items-center justify-center h-5 text-xs font-medium text-white bg-indigo-500 px-2 rounded">
//                                   4
//                                 </span>
//                               </div>
//                             )} */}
//                             </div>
//                           </NavLink>
//                         </li>
//                       </PermissionWrapper>
//                     )}
//                   </>
//                 );
//               })}
//             </ul>
//           </div>
//           {/* More group */}
//           <div>
//             <h3 className="text-xs uppercase text-slate-500 font-semibold pl-3">
//               <span
//                 className="hidden lg:block lg:sidebar-expanded:hidden 2xl:hidden text-center w-6"
//                 aria-hidden="true"
//               >
//                 •••
//               </span>
//             </h3>
//             <ul className="mt-3"></ul>
//           </div>
//         </div>

//         <div className="bg-primary pt-3  justify-end mt-auto flex-col mb-10">
//           {/* Logout button */}
//           <div className="px-3 py-2 mb-5">
//             <button
//               className={`block text-slate-200 truncate transition duration-150`}
//               onClick={onLogoutClick}
//             >
//               <div className="flex items-center justify-between">
//                 <div className="grow flex items-center">
//                   <div className="text-gray-400 shrink-0">
//                     <IoPower className="text-3xl" />
//                   </div>
//                 </div>
//               </div>
//             </button>
//           </div>

//           {/* Expand / collapse button */}
//           <div className="px-3 py-2 hidden lg:inline-flex 2xl:hidden">
//             <button onClick={() => setSidebarExpanded(!sidebarExpanded)}>
//               <span className="sr-only">Expand / collapse sidebar</span>
//               <svg
//                 className={`w-6 h-6 fill-current sidebar-expanded:rotate-180 ${
//                   sidebarExpanded ? "rotate-180" : ""
//                 }`}
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   className="text-slate-400"
//                   d="M19.586 11l-5-5L16 4.586 23.414 12 16 19.414 14.586 18l5-5H7v-2z"
//                 />
//                 <path className="text-slate-600" d="M3 23H1V1h2z" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SideBar;

import React, { Fragment, useEffect, useRef } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaAngleDown, FaAngleUp, FaXmark } from "react-icons/fa6";
import { IoPower } from "react-icons/io5";
import SidebarLinkGroup from "./SidebarLinkGroup";
import { SIDE_BAR_ITEMS } from "../../../constants/sidebar";
import { getValue } from "../../../utils/object";
import { useAuthContext } from "../../../hooks/contextConsumer.hook";
import { removeCookie } from "../../../utils/cookie";
import { AUTH_COOKIE_CONFIG } from "../../../constants/common";
import Logo from "../../../assets/img/logo.png";
import PATH from "../../../constants/path";

interface SideBarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (val: boolean) => unknown;
  sidebarExpanded?: boolean;
  setSidebarExpanded?: React.Dispatch<React.SetStateAction<boolean>>;
}

const SideBar: React.FC<SideBarProps> = ({
  sidebarOpen,
  setSidebarOpen,
  sidebarExpanded = true,
  setSidebarExpanded,
}) => {
  const location = useLocation();
  const { pathname } = location;
  const navigate = useNavigate();

  const { setIsLoggedIn } = useAuthContext();

  const trigger = useRef<HTMLButtonElement | null>(null);
  const sidebar = useRef<HTMLElement | null>(null);

  // Close mobile drawer when clicking outside
  useEffect(() => {
    const clickHandler = ({ target }: { target: EventTarget | null }) => {
      if (!sidebar.current || !trigger.current) return;
      if (
        !sidebarOpen ||
        sidebar.current.contains(target as Node) ||
        trigger.current.contains(target as Node)
      ) {
        return;
      }
      setSidebarOpen(false);
    };

    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  }, [sidebarOpen, setSidebarOpen]);

  // Close mobile drawer on Escape key
  useEffect(() => {
    const keyHandler = ({ keyCode }: { keyCode: number }) => {
      if (!sidebarOpen || keyCode !== 27) return;
      setSidebarOpen(false);
    };

    document.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  }, [sidebarOpen, setSidebarOpen]);

  const onLogoutClick = () => {
    setIsLoggedIn(false);
    removeCookie(AUTH_COOKIE_CONFIG.loggedInCookie);
    removeCookie(AUTH_COOKIE_CONFIG.userAccessToken);
    removeCookie(AUTH_COOKIE_CONFIG.userRefreshToken);
  };

  const showLabels = sidebarOpen || sidebarExpanded;

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 lg:hidden transition-opacity duration-200 ${
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar drawer on mobile and icon rail / full bar on desktop */}
      <aside
        id="sidebar"
        ref={sidebar}
        className={`flex flex-col fixed z-40 left-0 top-0 lg:static lg:translate-x-0 h-screen overflow-y-auto no-scrollbar shrink-0 bg-primaryDark pl-3 transition-all duration-200 ease-in-out ${
          sidebarOpen ? "translate-x-0 w-56" : "-translate-x-full w-56"
        } ${sidebarExpanded ? "lg:w-56" : "lg:w-20"}`}
      >
        {/* Top brand logo and mobile close button */}
        <div className="flex items-center justify-between mb-3 pr-3 pt-3">
          <button
            type="button"
            className="flex items-center overflow-hidden cursor-pointer"
            onClick={() => navigate(PATH.dashboard)}
          >
            <img
              src={Logo}
              alt="GladStone"
              className={`h-8 object-contain transition-all duration-200 ${
                showLabels ? "max-w-[140px]" : "max-w-[36px]"
              }`}
            />
          </button>

          <button
            type="button"
            ref={trigger}
            className="lg:hidden text-white hover:opacity-80 p-1 cursor-pointer"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <FaXmark className="text-lg" />
          </button>
        </div>

        {/* Navigation links */}
        <div className="bg-primary flex-1 rounded-l-xl py-2">
          <ul className="flex flex-col gap-1 pr-2">
            {SIDE_BAR_ITEMS.map((data) => {
              const hasChildren = getValue(data, "children", []).length > 0;
              const childrenLinks = data.children?.map((child) => child.link);
              const isActive = childrenLinks?.includes(pathname) || false;

              return (
                <Fragment key={data.title}>
                  {hasChildren ? (
                    <SidebarLinkGroup
                      activecondition={isActive}
                      permissions={data.permissions}
                    >
                      {(handleClick, open) => (
                        <>
                          <button
                            type="button"
                            title={!showLabels ? data.title : undefined}
                            className={`w-full text-left px-3 py-2 rounded-lg text-slate-200 truncate transition duration-150 cursor-pointer ${
                              isActive
                                ? "bg-primaryDark/60 text-white"
                                : "hover:text-white hover:bg-primaryDark/30"
                            }`}
                            onClick={() => {
                              if (!sidebarExpanded && setSidebarExpanded) {
                                setSidebarExpanded(true);
                                if (!open) handleClick();
                              } else {
                                handleClick();
                              }
                            }}
                          >
                            <div
                              className={`flex items-center ${
                                showLabels
                                  ? "justify-between"
                                  : "justify-center"
                              }`}
                            >
                              <div className="flex items-center min-w-0">
                                <div className="text-xl text-gray-200 shrink-0">
                                  {data.icon}
                                </div>
                                {showLabels && (
                                  <span className="text-sm font-medium ml-3 truncate">
                                    {data.title}
                                  </span>
                                )}
                              </div>
                              {showLabels && (
                                <div className="flex shrink-0 ml-2 text-slate-300 text-xs">
                                  {open ? <FaAngleUp /> : <FaAngleDown />}
                                </div>
                              )}
                            </div>
                          </button>

                          {showLabels && open && (
                            <ul className="pl-9 mt-1">
                              {data.children?.map((child) => (
                                <li
                                  className="mb-1 last:mb-0"
                                  key={child.title}
                                >
                                  <NavLink
                                    end
                                    to={child.link}
                                    className={({ isActive: childActive }) =>
                                      "block py-1 text-sm font-medium transition duration-150 truncate " +
                                      (childActive
                                        ? "text-secondary"
                                        : "text-slate-200 hover:text-white")
                                    }
                                  >
                                    {child.title}
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          )}
                        </>
                      )}
                    </SidebarLinkGroup>
                  ) : (
                    <li
                      className={`px-3 py-2 rounded-lg mb-0.5 last:mb-0 ${
                        pathname.includes(data.link!)
                          ? "bg-primaryDark text-white"
                          : "hover:bg-primaryDark/30"
                      }`}
                    >
                      <NavLink
                        end
                        to={data.link!}
                        title={!showLabels ? data.title : undefined}
                        className="block text-slate-200 hover:text-white truncate transition duration-150"
                      >
                        <div
                          className={`flex items-center ${
                            showLabels ? "" : "justify-center"
                          }`}
                        >
                          <div className="text-xl text-gray-200 shrink-0">
                            {data.icon}
                          </div>
                          {showLabels && (
                            <span className="text-sm font-medium ml-3 truncate">
                              {data.title}
                            </span>
                          )}
                        </div>
                      </NavLink>
                    </li>
                  )}
                </Fragment>
              );
            })}
          </ul>
        </div>

        {/* Bottom logout button */}
        <div className="bg-primary pt-3 pb-5 mt-auto pr-2">
          <button
            type="button"
            title={!showLabels ? "Logout" : undefined}
            className={`w-full flex items-center px-3 py-2 rounded-lg text-slate-200 hover:text-white hover:bg-primaryDark/30 transition duration-150 cursor-pointer ${
              showLabels ? "" : "justify-center"
            }`}
            onClick={onLogoutClick}
          >
            <IoPower className="text-xl text-gray-200 shrink-0" />
            {showLabels && (
              <span className="text-sm font-medium ml-3 truncate">Logout</span>
            )}
          </button>
        </div>
      </aside>
    </>
  );
};

export default SideBar;
