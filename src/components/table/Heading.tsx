import { FaPlus } from "react-icons/fa";
import Button from "../custom/Custombutton";

interface Props {
  heading: string;
  buttonshow?: boolean;
  buttontitle?: string;
  onAddBtnClick?:()=> void;
  
}

const TableHeading: React.FC<Props> = ({
  heading,
  buttonshow,
  buttontitle,
  onAddBtnClick,

}) => {
  return (
    <>
      <div className="flex justify-between py-5">
        <h1 className="text-xl font-bold ">{heading} </h1>
        {buttonshow && (
          <Button
            title={buttontitle!}
            component={<FaPlus className="" />}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddBtnClick?.();
            }}
            styles="bg-primary text-white px-2 py-1 rounded-xl flex items-center gap-2 "
          />
        )}
      </div>
    </>
  );
};

export default TableHeading;
