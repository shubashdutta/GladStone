import PATH from "../../../constants/path";
import { getValue } from "../../../utils/object";
import { Link, useNavigate } from "react-router-dom"; // Import Link from react-router-dom

interface Props {
  companyDetails: any;
}
const Companies: React.FC<Props> = ({ companyDetails }) => {
  const navigate = useNavigate();
  return (
    <>
      <div className="w-full px-5 py-5">
        <div className="flex justify-between ">
          <h5 className="text-xl xl:text-base">Company</h5>
          <Link
            to={`${PATH.company}`}
            className="text-primary xl:text-xs flex items-center "
          >
            View all
          </Link>
        </div>
        {companyDetails &&
          companyDetails.map((item: any) => (
            <div
              className="py-2  flex gap-5 hover:cursor-pointer"
              key={getValue(item, "_id")}
              onClick={() =>
                navigate(`${PATH.companydetails}/${getValue(item, "_id")}`)
              }
            >
              <img
                src={getValue(item, "logo")}
                alt="images"
                className="w-10 rounded-full"
              />
              <div className="flex flex-col">
                <h6 className=" xl:text-sm text-primaryText">
                  {getValue(item, "companyName")}
                </h6>
                <span className="xl:text-xs text-secondaryText">
                  {getValue(item, "state") +
                    ", " +
                    getValue(item, "city") +
                    ", " +
                    getValue(item, "area")}
                </span>
              </div>
            </div>
          ))}
      </div>
    </>
  );
};

export default Companies;
