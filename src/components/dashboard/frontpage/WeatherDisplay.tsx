import { useNavigate } from "react-router-dom";
import Button from "../../custom/Custombutton";
import { IoSunnyOutline } from "react-icons/io5";
import PATH from "../../../constants/path";
import moment from "moment";

const WeatherDisplay = () => {
  const navigate = useNavigate();

  // Get current time and date using moment
  const currentTime = moment().format("h:mm:ss A"); // Example: "8:02:09 AM"
  const currentDate = moment().format("Do MMMM YYYY"); // Example: "18th November 2023"

  const handleClick = () => {
    navigate(`${PATH.attendence}`);
  };

  return (
    <div className="">
      <div className="flex items-center gap-5">
        <IoSunnyOutline className="text-warning w-16 h-16" />
        <div className="flex flex-col">
          <span className="text-2xl text-lightprimary whitespace-nowrap">
            {currentTime}
          </span>
          <span className="text-xs text-lightprimary">Realtime Insight</span>
        </div>
      </div>

      <div className="py-5 text-center">
        <span className="text-primary text-lg">{currentDate}</span>
      </div>
      <div className="text-center pb-5">
        <Button
          title={"View Attendence"}
          styles="border rounded-xl text-white bg-primary py-2 px-6"
          onClick={handleClick}
        />
      </div>
    </div>
  );
};

export default WeatherDisplay;
