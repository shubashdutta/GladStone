interface Props {
  titleCount: string;
  title: string;
  show?: boolean;
}
const CustomDashBoardCard: React.FC<Props> = ({ titleCount, title, show }) => {
  return (
    <>
      <div className="bg-primary w-full  text-white text-center flex flex-col justify-center items-center gap-2 py-4 px-5 rounded-xl shadow">
        <h1 className="text-sm font-semibold ">{titleCount}</h1>
        <h3 className="text-sm">{title}</h3>
        {show && <p className="text-xs">1 New Employees</p>}
      </div>
    </>
  );
};

export default CustomDashBoardCard;
