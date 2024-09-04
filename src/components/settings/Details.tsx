// import { FaRegEdit } from "react-icons/fa";
import Logo from "../../assets/img/logo.png";
import { getValue } from "../../utils/object";

interface Props {
  data: any;
}
const Details: React.FC<Props> = ({ data }) => {
  return (
    <div className="flex justify-between p-6 border ">
      <div className="h-full flex items-center gap-16">
        <div className="h-full ">
          <img className="w-52" src={Logo} alt="" />
        </div>
        <div className="h-full flex flex-col gap-2 ">
          <h1 className="text-xl font-semibold">GladStone Hospitality</h1>
          <p>{getValue(data, "phoneNumber")}</p>
          <p>{getValue(data, "email")}</p>
          <p>
            {getValue(data, "street")}, {getValue(data, "city")},{" "}
            {getValue(data, "state")}, {getValue(data, "country")}{" "}
          </p>
        </div>
      </div>
      {/* <div className="h-full ">
        <FaRegEdit className="text-primary text-2xl" />
      </div> */}
    </div>
  );
};

export default Details;
