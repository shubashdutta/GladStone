import React, { useRef, useState } from "react";
import { GoTriangleDown } from "react-icons/go";
/* import useClickOutside from "../../../hooks/useClickOutside"; */
interface IuserDropDownProps {
  img: string;
  name: string;
  email: string;
}
const UserDropDown: React.FC<IuserDropDownProps> = ({ img, name, email }) => {
  const profileRef = useRef(null);
  const [isopen, setIsOpen] = useState(false);
/*   useClickOutside(profileRef, () => setIsOpen(false)); */
  return (
    <div
      ref={profileRef}
      onClick={() => {
        setIsOpen(!isopen);
      }}
      className="group relative flex md:gap-2 pl-4 items-center"
    >
      <img
        src={img}
        className="border-4 border-secondary rounded-full aspect-square w-8 h-8 md:w-10 md:h-10"
        alt=""
      />

      <GoTriangleDown className="text-3xl md:hidden" />
      <div
        className={
          "absolute overflow-hidden md:hidden top-full transition-all right-0 pt-2 " +
          (isopen ? "block " : "hidden")
        }
      >
        <div
          className={
            "bg-primary text-white p-2 rounded-md flex flex-col items-center "
          }
        >
          <p className="whitespace-nowrap pr-4 text-sm md:text-xl">{name}</p>
          <p className=" pr-4 text-xs md:text-md cursor-pointer">{email}</p>
        </div>
      </div>
      <div className="hidden md:block cursor-pointer">
        <p className="whitespace-nowrap pr-4 text-sm md:text-xl">{name}</p>
        <p className=" pr-4 text-xs md:text-md cursor-pointer">{email}</p>
      </div>
    </div>
  );
};

export default UserDropDown;
