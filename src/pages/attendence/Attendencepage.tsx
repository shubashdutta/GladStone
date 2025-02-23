import AttendanceActions from "./table/AttendanceActions";
import AttendanceCalendar from "./partial/AttendanceCalendar";
import AttendenceTable from "./partial/AttendenceTable";
import WorkPlan from "./table/WorkPlan";
import BasicTab from "../../components/custom/BasicTab";
import Heading from "../../components/table/Heading";
import EmployeePaidOff from "./partial/EmployeePaidOff";

const EmployeeAttendance = () => {
  const Tabs = [
    {
      label: "Attendance Table",
      content: <AttendenceTable />,
    },
    { label: "Paid Off Table ", content: <EmployeePaidOff /> },

    { label: "Attendance Action", content: <AttendanceActions /> },
    { label: "Attendence Calendar", content: <AttendanceCalendar /> },
    { label: "Work Plan", content: <WorkPlan /> },
  ];

  return (
    <>
      <div className="px-8">
        <Heading heading={"Employee Attendance"} />
        <div className="py-1">
          <BasicTab tabs={Tabs} />
        </div>
      </div>
    </>
  );
};

export default EmployeeAttendance;
