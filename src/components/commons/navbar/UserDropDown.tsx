import React, { useRef, useState } from "react";
import { CiLocationOn, CiMail } from "react-icons/ci";
import phone from "../../../assets/svg/Group.svg";
import setting from "../../../assets/svg/material-symbols_settings-account-box.svg";

import { TbBriefcase2 } from "react-icons/tb";
import { PiSignOutBold } from "react-icons/pi";
import { Link } from "react-router-dom";
import PATH from "../../../constants/path";
import { useAuthContext } from "../../../hooks/contextConsumer.hook";
import { removeCookie } from "../../../utils/cookie";
import { AUTH_COOKIE_CONFIG } from "../../../constants/common";
import { getValue } from "../../../utils/object";
import { useClickOutside } from "../../../hooks/useClickOutside";
interface IuserDropDownProps {
  img: string;
  name: string;
  email: string;
  userProfile?: any;
}
const UserDropDown: React.FC<IuserDropDownProps> = ({ img, userProfile }) => {
  const profileRef = useRef(null);
  const ignoreClickRef = useRef(null);
  const [isopen, setIsOpen] = useState(false);
  const { setIsLoggedIn } = useAuthContext();
  const onLogoutClick = () => {
    setIsLoggedIn(false);
    removeCookie(AUTH_COOKIE_CONFIG.loggedInCookie);
    removeCookie(AUTH_COOKIE_CONFIG.userAccessToken);
    removeCookie(AUTH_COOKIE_CONFIG.userRefreshToken);
  };
  useClickOutside(profileRef, isopen, setIsOpen, [ignoreClickRef]);

  return (
    <div
      ref={profileRef}
      onClick={() => {
        setIsOpen(!isopen);
      }}
      className="group relative flex md:gap-2 pl-4 items-center "
    >
      <img
        src={img}
        className="border-4 border-secondary rounded-full aspect-square w-8 h-8 md:w-10 md:h-10"
        alt=""
      />
      {isopen && (
        <>
          <div
            className={
              "absolute overflow-hidden  top-full transition-all right-0 mt-2 shadow-2xl w-[250px] p-2  bg-white rounded-lg z-50 " +
              (isopen ? "block " : "hidden")
            }
          >
            <div
              className={
                "bg-white text-black p-1 rounded-md flex flex-col items-center z-50  w-auto overflow-hidden "
              }
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-5">
                <img
                  src="https://picsum.photos/200/300?grayscale"
                  className="w-full h-full"
                  alt=""
                />
              </div>
              <p className=" pr-4 text-sm md:text-xl ">
                {userProfile?.name
                  ? userProfile?.name
                  : userProfile?.role?.label}
              </p>
              <div
                ref={ignoreClickRef}
                className="text-gray-500 my-3 flex flex-col gap-3 break-words w-full "
              >
                <div className="pr-4 text-xs md:text-sm cursor-pointer flex  gap-3 break-words text-wrap w-full">
                  <div>
                    <CiMail className="text-primary mt-1" size={20} />
                  </div>
                  <span
                    style={{
                      wordBreak: "break-all",
                    }}
                  >
                    {" "}
                    {userProfile?.email}
                  </span>
                </div>

                <span className=" pr-4 text-xs md:text-sm cursor-pointer flex items-center gap-3">
                  {" "}
                  <img src={phone} className="text-primary h-5 w-5" />
                  971-58983
                </span>
                <p className=" pr-4 text-xs md:text-sm cursor-pointer flex items-center gap-3">
                  <TbBriefcase2 className="text-primary font-light" size={20} />
                  {getValue(userProfile, "role.label")}
                </p>
                <p className=" pr-4 text-xs md:text-sm cursor-pointer flex items-center gap-3">
                  <CiLocationOn className="text-primary " size={20} />
                  Dubai, UAE
                </p>
              </div>
              <hr className="bg-primary  w-full h-0.5 mt-2 mb-3" />
              <div>
                <div className="flex flex-col gap-3">
                  <Link to={PATH.accountSettings}>
                    <p className="flex gap-2 items-center whitespace-nowrap text-sm md:text-base">
                      <img src={setting} className="text-primary h-5 w-5" />
                      Account Settings
                    </p>
                  </Link>

                  <button
                    className="flex gap-2 items-center whitespace-nowrap  text-sm md:text-base "
                    onClick={onLogoutClick}
                  >
                    <PiSignOutBold className="text-primary" size={20} />
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="hidden md:block cursor-pointer">
        <p className="whitespace-nowrap pr-4 text-sm md:text-xl">
          {userProfile?.name}
        </p>
        <p className=" pr-4 text-xs md:text-md cursor-pointer">
          {userProfile?.email}
        </p>
      </div>
    </div>
  );
};

export default UserDropDown;
