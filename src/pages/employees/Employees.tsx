import BasicTab from "../../components/custom/BasicTab";
import Heading from "../../components/table/Heading";
import ActiveEmployee from "./ActiveEmployee";
import AllEmployee from "./AllEmployee";
import InActiveEmployee from "./InActiveEmployee";

const Employee = () => {
  const Tabs = [
    {
      label: "All Employee",
      content: <AllEmployee />,
    },
    { label: "Active Employee", content: <ActiveEmployee /> },
    { label: "InActive Employee", content: <InActiveEmployee /> },
  ];
  return (
    <>
      <div className="px-8">
        <Heading heading={"Employees"} />
        <div className="py-1">
          <BasicTab tabs={Tabs} />
        </div>
      </div>
    </>
  );
};

export default Employee;
